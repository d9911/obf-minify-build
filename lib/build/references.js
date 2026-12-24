import { createHash } from 'node:crypto';
import path from 'node:path/posix';
import { isJavaScriptTag, tokenizeHtml } from '../transform/html.js';
import { flattenTokens, lexJavaScript } from '../transform/javascript/lexer.js';

const HASHED_EXTENSIONS = new Set([
  '.css',
  '.js',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.svg',
  '.webp',
]);

export function isRemoteReference(reference) {
  return (
    reference.startsWith('//')
    || reference.startsWith('#')
    || /^[a-z][a-z\d+.-]*:/i.test(reference)
  );
}

function splitReference(reference) {
  const match = reference.match(/^([^?#]*)(.*)$/);
  return { pathname: match[1], suffix: match[2] };
}

function decodePath(pathname) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

// Path from the source root to a local file, or null for a remote reference.
export function resolveLocalReference(ownerPath, reference) {
  const { pathname } = splitReference(reference);
  if (!pathname || isRemoteReference(reference)) return null;
  const decodedPath = decodePath(pathname);
  return path.normalize(
    decodedPath.startsWith('/')
      ? decodedPath.slice(1)
      : path.join(path.dirname(ownerPath), decodedPath),
  );
}

// basePath is the file that will hold the reference. It differs from ownerPath
// when a stylesheet or a script moves into an HTML document.
function resolveManifestReference(
  ownerPath,
  reference,
  manifest,
  basePath = ownerPath,
) {
  const target = resolveLocalReference(ownerPath, reference);
  if (target === null) return null;
  const { pathname, suffix } = splitReference(reference);
  const rootRelative = pathname.startsWith('/');
  const hashedTarget = manifest[target];
  if (!hashedTarget) return null;

  let rewritten = rootRelative
    ? `/${hashedTarget}`
    : path.relative(path.dirname(basePath), hashedTarget);
  if (!rootRelative && !rewritten.startsWith('.')) rewritten = `./${rewritten}`;
  if (decodePath(pathname) !== pathname) rewritten = encodeURI(rewritten);
  return `${rewritten}${suffix}`;
}

function applyReplacements(source, replacements) {
  return replacements
    .sort((left, right) => right.start - left.start)
    .reduce(
      (output, replacement) => (
        `${output.slice(0, replacement.start)}`
        + `${replacement.value}${output.slice(replacement.end)}`
      ),
      source,
    );
}

function replaceStringToken(replacements, token, value) {
  const quote = token.text[0];
  replacements.push({
    start: token.start,
    end: token.end,
    value: `${quote}${value}${quote}`,
  });
}

function nextCodeToken(tokens, index) {
  let next = index + 1;
  while (tokens[next]?.type === 'comment') next += 1;
  return { index: next, token: tokens[next] };
}

export function rewriteJavaScriptReferences(
  source,
  ownerPath,
  manifest,
  warnings = [],
  basePath = ownerPath,
) {
  const lexed = lexJavaScript(source);
  if (lexed.error) return source;

  const tokens = flattenTokens(lexed.tokens);
  const replacements = [];

  // Bare specifiers such as "lodash" are package names, not local files.
  const replaceSpecifier = token => {
    const specifier = token.text.slice(1, -1);
    if (!/^\.{0,2}\//.test(specifier)) return;
    const rewritten = resolveManifestReference(
      ownerPath,
      specifier,
      manifest,
      basePath,
    );
    if (rewritten) replaceStringToken(replacements, token, rewritten);
  };

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token.type !== 'keyword' || (token.text !== 'import' && token.text !== 'export')) {
      continue;
    }

    const next = nextCodeToken(tokens, index);
    if (token.text === 'import' && next.token?.text === '(') {
      const argument = nextCodeToken(tokens, next.index);
      if (argument.token?.type !== 'string') {
        warnings.push(`Cannot rewrite computed dynamic import in ${ownerPath}`);
        continue;
      }
      replaceSpecifier(argument.token);
      continue;
    }

    if (token.text === 'import' && next.token?.type === 'string') {
      replaceSpecifier(next.token);
      continue;
    }

    for (let cursor = next.index; cursor < tokens.length; cursor += 1) {
      const candidate = tokens[cursor];
      if (candidate.text === ';') break;
      if (
        candidate.type === 'identifier'
        && candidate.text === 'from'
      ) {
        const specifier = nextCodeToken(tokens, cursor).token;
        if (specifier?.type === 'string') replaceSpecifier(specifier);
        break;
      }
    }
  }

  return applyReplacements(source, replacements);
}

// Paths in ordinary strings, as in fetch('img/a.png'), cannot be rewritten safely:
// their base depends on the code that uses them. The build reports them instead.
export function findPlainPaths(source, ownerPath, manifest) {
  const lexed = lexJavaScript(source);
  if (lexed.error) return [];
  const tokens = flattenTokens(lexed.tokens).filter(token => token.type !== 'comment');
  const found = new Set();

  tokens.forEach((token, index) => {
    if (token.type !== 'string') return;
    const previous = tokens[index - 1]?.text;
    if (previous === 'import' || previous === 'from') return;
    if (previous === '(' && tokens[index - 2]?.text === 'import') return;

    const value = token.text.slice(1, -1);
    const isRenamed = [ownerPath, 'index.html'].some(base => {
      const target = resolveLocalReference(base, value);
      return target !== null && Object.hasOwn(manifest, target);
    });
    if (isRenamed) found.add(value);
  });
  return [...found];
}

function readCssQuoted(source, start) {
  const quote = source[start];
  let escaped = false;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (escaped) {
      escaped = false;
    } else if (character === '\\') {
      escaped = true;
    } else if (character === quote) {
      return index;
    }
  }
  return -1;
}

export function rewriteCssReferences(
  source,
  ownerPath,
  manifest,
  basePath = ownerPath,
) {
  const rewriteCssValue = value => (
    resolveManifestReference(ownerPath, value, manifest, basePath) ?? value
  );
  let output = '';
  let index = 0;

  while (index < source.length) {
    if (source.startsWith('/*', index)) {
      const end = source.indexOf('*/', index + 2);
      const finish = end === -1 ? source.length : end + 2;
      output += source.slice(index, finish);
      index = finish;
      continue;
    }

    if (source[index] === '"' || source[index] === "'") {
      const end = readCssQuoted(source, index);
      const finish = end === -1 ? source.length : end + 1;
      output += source.slice(index, finish);
      index = finish;
      continue;
    }

    const urlMatch = source.slice(index).match(/^url\(\s*/i);
    if (urlMatch) {
      const valueStart = index + urlMatch[0].length;
      const quote = source[valueStart] === '"' || source[valueStart] === "'"
        ? source[valueStart]
        : '';
      const contentStart = valueStart + quote.length;
      let contentEnd;
      let finish;

      if (quote) {
        contentEnd = readCssQuoted(source, valueStart);
        if (contentEnd === -1) {
          output += source.slice(index);
          break;
        }
        let closing = contentEnd + 1;
        while (/\s/.test(source[closing] ?? '')) closing += 1;
        if (source[closing] !== ')') {
          output += source.slice(index, closing);
          index = closing;
          continue;
        }
        finish = closing + 1;
      } else {
        const closing = source.indexOf(')', contentStart);
        if (closing === -1) {
          output += source.slice(index);
          break;
        }
        contentEnd = closing;
        while (
          contentEnd > contentStart
          && /\s/.test(source[contentEnd - 1])
        ) {
          contentEnd -= 1;
        }
        finish = closing + 1;
      }

      const value = source.slice(contentStart, contentEnd);
      const rewritten = rewriteCssValue(value);
      output += source.slice(index, contentStart);
      output += rewritten;
      output += source.slice(contentEnd, finish);
      index = finish;
      continue;
    }

    const importMatch = source.slice(index).match(/^@import\s+/i);
    if (importMatch) {
      const quoteStart = index + importMatch[0].length;
      if (source[quoteStart] === '"' || source[quoteStart] === "'") {
        const quoteEnd = readCssQuoted(source, quoteStart);
        if (quoteEnd === -1) {
          output += source.slice(index);
          break;
        }
        const value = source.slice(quoteStart + 1, quoteEnd);
        output += source.slice(index, quoteStart + 1);
        output += rewriteCssValue(value);
        output += source[quoteEnd];
        index = quoteEnd + 1;
        continue;
      }
    }

    output += source[index];
    index += 1;
  }

  return output;
}

const ATTRIBUTE = /(\s)([\w:-]+)(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;

function rewriteSrcset(value, htmlPath, manifest) {
  return value.replace(
    /(^|,\s*|\s,)([^\s,]\S*)/g,
    (match, before, reference) => {
      const trailing = reference.match(/,*$/)[0];
      const url = reference.slice(0, reference.length - trailing.length);
      const rewritten = resolveManifestReference(htmlPath, url, manifest);
      return rewritten ? `${before}${rewritten}${trailing}` : match;
    },
  );
}

function rewriteAttributeValue(tagName, name, value, htmlPath, manifest) {
  if (name === 'style') return rewriteCssReferences(value, htmlPath, manifest);
  if (/(?:^|-)srcset$/.test(name)) return rewriteSrcset(value, htmlPath, manifest);
  if (
    /(?:^|[:-])(?:src|href|poster)$/.test(name)
    || (tagName === 'object' && name === 'data')
  ) return resolveManifestReference(htmlPath, value, manifest) ?? value;
  return value;
}

function rewriteTag(tag, tagName, htmlPath, manifest) {
  return tag.replace(
    ATTRIBUTE,
    (attribute, space, name, equals, double, single, bare) => {
      const value = double ?? single ?? bare;
      const rewritten = rewriteAttributeValue(
        tagName,
        name.toLowerCase(),
        value,
        htmlPath,
        manifest,
      );
      if (rewritten === value) return attribute;
      const quote = single === undefined ? '"' : "'";
      return `${space}${name}${equals}${quote}${rewritten}${quote}`;
    },
  );
}

// Rewrites string values such as "src": "icon.png" without reformatting JSON.
export function rewriteJsonReferences(source, ownerPath, manifest, key = 'src') {
  return source.replace(
    new RegExp(`("${key}"\\s*:\\s*")([^"\\\\]+)(")`, 'g'),
    (match, before, reference, after) => {
      const rewritten = resolveManifestReference(ownerPath, reference, manifest);
      return rewritten ? `${before}${rewritten}${after}` : match;
    },
  );
}

export function rewriteHtmlReferences(source, htmlPath, manifest, warnings = []) {
  return tokenizeHtml(source, htmlPath, false).map(token => {
    if (token.type === 'tag') {
      return rewriteTag(token.text, token.name, htmlPath, manifest);
    }
    if (token.type !== 'raw' || !token.name) return token.text;

    const open = rewriteTag(token.open, token.name, htmlPath, manifest);
    let { content } = token;
    if (token.name === 'style') {
      content = rewriteCssReferences(content, htmlPath, manifest);
    } else if (token.name === 'pre') {
      content = rewriteHtmlReferences(content, htmlPath, manifest, warnings);
    } else if (token.name === 'script') {
      if (/\btype\s*=\s*["']?importmap/i.test(token.open)) {
        content = rewriteJsonReferences(content, htmlPath, manifest, '[^"]*');
      } else if (isJavaScriptTag(token.open)) {
        content = rewriteJavaScriptReferences(content, htmlPath, manifest, warnings);
      }
    }
    return `${open}${content}${token.close}`;
  }).join('');
}

const REWRITERS = new Map([
  ['.html', rewriteHtmlReferences],
  ['.css', (source, owner, manifest) => (
    rewriteCssReferences(source, owner, manifest)
  )],
  ['.js', rewriteJavaScriptReferences],
  ['.webmanifest', (source, owner, manifest) => (
    rewriteJsonReferences(source, owner, manifest)
  )],
]);

export function rewriteReferences(files, manifest, warnings) {
  const rewritten = new Map();
  for (const [relativePath, content] of files) {
    const rewrite = REWRITERS.get(path.extname(relativePath).toLowerCase());
    rewritten.set(
      manifest[relativePath] ?? relativePath,
      rewrite
        ? rewrite(content.toString('utf8'), relativePath, manifest, warnings)
        : content,
    );
  }
  return rewritten;
}

function sha256(...parts) {
  const hash = createHash('sha256');
  for (const part of parts) hash.update(part);
  return hash.digest('hex');
}

// Maps every hashed file to its new name. The hash covers the file and all local
// files it refers to: when a dependency changes, its importers are renamed too.
export function createManifest(files, keepsName = () => false) {
  const hashed = new Map(
    [...files].filter(([relativePath]) => (
      HASHED_EXTENSIONS.has(path.extname(relativePath).toLowerCase())
      && !keepsName(relativePath)
    )),
  );
  const digests = new Map();
  const dependencies = new Map();

  for (const [relativePath, content] of hashed) {
    digests.set(relativePath, sha256(content));
    const found = new Set();
    // A manifest that rewrites nothing and records what was asked for.
    const recorder = new Proxy({}, {
      get(_, target) {
        if (hashed.has(target)) found.add(target);
        return undefined;
      },
    });
    REWRITERS.get(path.extname(relativePath).toLowerCase())
      ?.(content.toString('utf8'), relativePath, recorder, []);
    dependencies.set(relativePath, found);
  }

  const manifest = {};
  for (const [relativePath, content] of hashed) {
    const reachable = new Set([relativePath]);
    for (const current of reachable) {
      for (const dependency of dependencies.get(current)) reachable.add(dependency);
    }
    reachable.delete(relativePath);
    const parts = [...reachable].sort()
      .map(dependency => `\0${dependency}\0${digests.get(dependency)}`);
    const hash = sha256(content, ...parts).slice(0, 8);
    const extension = path.extname(relativePath);
    manifest[relativePath] = (
      `${relativePath.slice(0, -extension.length)}.${hash}${extension}`
    );
  }
  return manifest;
}

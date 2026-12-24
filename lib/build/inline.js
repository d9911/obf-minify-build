import { isJavaScriptTag, tokenizeHtml } from '../transform/html.js';
import { rewriteCssReferences } from '../references/css.js';
import { rewriteJavaScriptReferences } from '../references/javascript.js';
import { isRemoteReference, resolveLocalReference } from '../references/paths.js';

// Keeps every file name and only recalculates the relative path to it.
const SAME_NAMES = new Proxy({}, { get: (_, target) => target });

function attribute(tag, name) {
  const match = tag.match(
    new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i'),
  );
  return match ? match[1] ?? match[2] ?? match[3] : null;
}

function hasAttribute(tag, name) {
  return new RegExp(`\\s${name}(?=[\\s=/>])`, 'i').test(tag);
}

function withoutAttributes(tag, names) {
  return tag.replace(
    new RegExp(
      `\\s(?:${names.join('|')})(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'>]+))?(?=[\\s/>])`,
      'gi',
    ),
    '',
  );
}

function findContent(kind, reference, htmlPath, files, warnings) {
  if (!reference || isRemoteReference(reference)) return null;
  const sourcePath = resolveLocalReference(htmlPath, reference);
  const content = files.get(sourcePath);
  if (content === undefined) {
    warnings.push(`Missing local ${kind} referenced by ${htmlPath}: ${reference}`);
    return null;
  }
  return { sourcePath, content: content.toString('utf8') };
}

function inlineStylesheet(token, htmlPath, files, warnings) {
  const isStylesheet = token.type === 'tag'
    && token.name === 'link'
    && attribute(token.text, 'rel')?.trim().toLowerCase() === 'stylesheet';
  if (!isStylesheet) return null;
  const found = findContent(
    'stylesheet',
    attribute(token.text, 'href'),
    htmlPath,
    files,
    warnings,
  );
  if (!found) return null;

  const css = rewriteCssReferences(
    found.content,
    found.sourcePath,
    SAME_NAMES,
    htmlPath,
  ).replace(/<\/(?=style)/gi, '<\\/');
  const media = attribute(token.text, 'media');
  return `<style${media ? ` media="${media}"` : ''}>${css}</style>`;
}

function inlineScript(token, htmlPath, files, warnings) {
  const isScript = token.type === 'raw'
    && token.name === 'script'
    && isJavaScriptTag(token.open);
  if (!isScript) return null;
  const found = findContent(
    'script',
    attribute(token.open, 'src'),
    htmlPath,
    files,
    warnings,
  );
  if (!found) return null;

  const code = rewriteJavaScriptReferences(
    found.content,
    found.sourcePath,
    SAME_NAMES,
    [],
    htmlPath,
  )
    .replace(/<\/(?=script)/gi, '<\\/')
    .replace(/<!--/g, '\\x3C!--');
  const open = withoutAttributes(
    token.open,
    ['src', 'defer', 'async', 'integrity', 'crossorigin'],
  );
  const isModule = /\stype\s*=\s*["']?module/i.test(token.open);
  return {
    html: `${open}${code}</script>`,
    // Browsers ignore "defer" on inline scripts, so the script moves instead.
    deferred: !isModule
      && hasAttribute(token.open, 'defer')
      && !hasAttribute(token.open, 'async'),
  };
}

export function inlineResources(htmlPath, html, files, options, warnings) {
  if (!options.inlineCss && !options.inlineJs) return html;

  const output = [];
  const deferred = [];
  let bodyEnd = -1;

  for (const token of tokenizeHtml(html, htmlPath, false)) {
    const style = options.inlineCss
      ? inlineStylesheet(token, htmlPath, files, warnings)
      : null;
    const script = options.inlineJs
      ? inlineScript(token, htmlPath, files, warnings)
      : null;

    if (token.type === 'tag' && token.name === 'body' && token.closing) {
      bodyEnd = output.length;
    }
    if (script?.deferred) deferred.push(script.html);
    else output.push(style ?? script?.html ?? token.text);
  }

  output.splice(bodyEnd === -1 ? output.length : bodyEnd, 0, ...deferred);
  return output.join('');
}

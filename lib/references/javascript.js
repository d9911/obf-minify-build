import { flattenTokens, lexJavaScript } from '../transform/javascript/lexer.js';
import { resolveLocalReference, resolveManifestReference } from './paths.js';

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

import { flattenTokens } from './lexer.js';

const RESERVED = new Set([
  'await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger',
  'default', 'delete', 'do', 'else', 'export', 'extends', 'finally', 'for',
  'function', 'if', 'import', 'in', 'instanceof', 'let', 'new', 'return',
  'static', 'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void',
  'while', 'with', 'yield',
]);

function matching(tokens, start, open, close) {
  let depth = 0;
  for (let index = start; index < tokens.length; index += 1) {
    if (tokens[index].text === open) depth += 1;
    if (tokens[index].text === close) depth -= 1;
    if (depth === 0) return index;
  }
  return -1;
}

function replacementName(index, used) {
  let value = index;
  while (index < Number.MAX_SAFE_INTEGER) {
    let name = '_';
    do {
      name += String.fromCharCode(97 + (value % 26));
      value = Math.floor(value / 26) - 1;
    } while (value >= 0);
    if (!used.has(name) && !RESERVED.has(name)) return name;
    index += 1;
    value = index;
  }
  throw new Error('Could not generate a local identifier');
}

// For every token, the index of the bracket that directly encloses it.
function enclosingBrackets(tokens) {
  const stack = [];
  return tokens.map((token, index) => {
    if (token.type !== 'punctuator') return stack.at(-1) ?? -1;
    if (['(', '[', '{'].includes(token.text)) {
      const parent = stack.at(-1) ?? -1;
      stack.push(index);
      return parent;
    }
    if ([')', ']', '}'].includes(token.text)) stack.pop();
    return stack.at(-1) ?? -1;
  });
}

// `{ name = 1 }` inside a destructuring pattern is a property name as well.
function isPatternDefault(tokens, index, parent) {
  if (tokens[index + 1]?.text !== '=' || tokens[parent]?.text !== '{') return false;
  if (!['{', ','].includes(tokens[index - 1]?.text)) return false;
  return ['(', ',', '[', ':', '=', 'const', 'let', 'var']
    .includes(tokens[parent - 1]?.text);
}

function isMethodName(tokens, index) {
  if (tokens[index + 1]?.text !== '(') return false;
  const end = matching(tokens, index + 1, '(', ')');
  return end !== -1 && tokens[end + 1]?.text === '{';
}

// Token range in which a let, const, or catch binding is visible.
function bindingRange(tokens, parent) {
  if (tokens[parent].text === '{') {
    return [parent, matching(tokens, parent, '{', '}')];
  }
  const headerEnd = matching(tokens, parent, '(', ')');
  if (headerEnd === -1 || tokens[headerEnd + 1]?.text !== '{') return null;
  return [parent, matching(tokens, headerEnd + 1, '{', '}')];
}

function isUnsafeReference(tokens, index) {
  const previous = tokens[index - 1]?.text;
  const next = tokens[index + 1]?.text;
  const shorthand = ['{', ','].includes(previous) && [',', '}'].includes(next);
  return previous === '.' || previous === '?.' || next === ':' || shorthand;
}

export function analyzeScopes(tokens) {
  const replacements = new Map();
  const parents = enclosingBrackets(tokens);
  const used = new Set(
    flattenTokens(tokens)
      .filter(token => token.type === 'identifier')
      .map(token => token.text),
  );
  let generated = 0;

  for (let index = 0; index < tokens.length; index += 1) {
    if (tokens[index].type !== 'keyword' || tokens[index].text !== 'function') continue;
    let parametersStart = index + 1;
    while (parametersStart < tokens.length && tokens[parametersStart].text !== '(') {
      parametersStart += 1;
    }
    if (parametersStart === tokens.length) continue;
    const parametersEnd = matching(tokens, parametersStart, '(', ')');
    const bodyStart = parametersEnd + 1;
    if (parametersEnd === -1 || tokens[bodyStart]?.text !== '{') continue;
    const bodyEnd = matching(tokens, bodyStart, '{', '}');
    if (bodyEnd === -1) continue;

    const body = tokens.slice(bodyStart + 1, bodyEnd);
    if (body.some(token => ['function', '=>', 'class'].includes(token.text))) continue;

    // Name -> ranges where the binding is visible; null means the whole function.
    const candidates = new Map();
    const declare = (name, range) => {
      if (range === null || candidates.get(name) === null) candidates.set(name, null);
      else candidates.set(name, [...(candidates.get(name) ?? []), range]);
    };
    const templateNames = new Set(
      flattenTokens(body.flatMap(token => token.nested ?? [])).map(token => token.text),
    );
    let simpleParameters = true;
    for (let cursor = parametersStart + 1; cursor < parametersEnd; cursor += 1) {
      if (tokens[cursor].type === 'identifier') declare(tokens[cursor].text, null);
      else if (tokens[cursor].text !== ',') {
        simpleParameters = false;
        break;
      }
    }
    if (!simpleParameters) continue;
    for (let cursor = bodyStart + 1; cursor < bodyEnd; cursor += 1) {
      if (
        ['let', 'const', 'var'].includes(tokens[cursor].text)
        && tokens[cursor + 1]?.type === 'identifier'
      ) {
        const wholeFunction = tokens[cursor].text === 'var'
          || parents[cursor] === bodyStart;
        declare(
          tokens[cursor + 1].text,
          wholeFunction ? null : bindingRange(tokens, parents[cursor]) ?? [-1, -1],
        );
      }
      if (tokens[cursor].text === 'catch' && tokens[cursor + 1]?.text === '('
        && tokens[cursor + 2]?.type === 'identifier') {
        declare(
          tokens[cursor + 2].text,
          bindingRange(tokens, cursor + 1) ?? [-1, -1],
        );
      }
    }

    for (const [candidate, ranges] of candidates) {
      const indexes = [];
      let unsafe = templateNames.has(candidate);
      for (let cursor = parametersStart + 1; cursor < bodyEnd; cursor += 1) {
        if (tokens[cursor].text !== candidate) continue;
        const visible = ranges === null
          || ranges.some(([start, end]) => cursor > start && cursor < end);
        if (
          !visible
          || isUnsafeReference(tokens, cursor)
          || isMethodName(tokens, cursor)
          || isPatternDefault(tokens, cursor, parents[cursor])
        ) {
          unsafe = true;
          break;
        }
        indexes.push(cursor);
      }
      if (unsafe || indexes.length === 0) continue;
      const replacement = replacementName(generated, used);
      generated += 1;
      used.add(replacement);
      for (const tokenIndex of indexes) replacements.set(tokenIndex, replacement);
    }
    index = bodyEnd;
  }

  return { replacements, reason: null };
}

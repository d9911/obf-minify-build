import { flattenTokens, lexJavaScript } from './lexer.js';
import { analyzeScopes } from './scopes.js';

// Punctuators that can end a statement. After any other punctuator a line break
// has no meaning and can be removed.
const STATEMENT_END = new Set([')', ']', '}', '++', '--']);

// Punctuators that always continue or close the previous statement.
const CONTINUATION = new Set([
  ';', ',', ')', ']', '}', '.', '?.', ':', '?', '=', '==', '===', '!=', '!==',
  '&&', '||', '??', '<', '>', '<=', '>=', '%', '&', '|', '^',
]);

// Automatic semicolon insertion depends on line breaks, so a break stays unless
// one of its neighbours proves that no statement can end there.
function needsLineBreak(previous, current) {
  if (!previous || !current.lineBreakBefore) return false;
  if (previous.type === 'punctuator' && !STATEMENT_END.has(previous.text)) return false;
  return !(current.type === 'punctuator' && CONTINUATION.has(current.text));
}

function needsSpace(previous, current) {
  if (!previous) return false;
  const wordLike = new Set(['identifier', 'privateIdentifier', 'keyword', 'number']);
  if (
    (wordLike.has(previous.type) || previous.type === 'regex')
    && wordLike.has(current.type)
  ) return true;
  if (previous.type === 'number' && current.text.startsWith('.')) return true;
  if ((previous.text === '+' && current.text.startsWith('+'))
    || (previous.text === '-' && current.text.startsWith('-'))) return true;
  if (previous.text.endsWith('/') && current.text.startsWith('/')) return true;
  return false;
}

function isDirective(token, previous, next, previousIsDirective) {
  const startsStatement = !previous
    || previous.text === '{'
    || previous.text === ';'
    || previousIsDirective;
  const endsStatement = !next
    || next.text === ';'
    || next.text === '}'
    || next.lineBreakBefore;
  return startsStatement && endsStatement;
}

function encodeString(token, previous, next, beforePrevious) {
  if (token.text.includes('\\')) return token.text;
  if (previous?.text === 'import' || previous?.text === 'from') return token.text;
  if (previous?.text === '(' && beforePrevious?.text === 'import') return token.text;
  if (next?.text === ':') return token.text;

  const quote = token.text[0];
  const content = token.text.slice(1, -1);
  if ([...content].some(character => character.codePointAt(0) > 0xffff)) {
    return token.text;
  }
  const encoded = [...content].map(character => {
    const code = character.charCodeAt(0);
    return code <= 0xff
      ? `\\x${code.toString(16).padStart(2, '0')}`
      : `\\u${code.toString(16).padStart(4, '0')}`;
  }).join('');
  return `${quote}${encoded}${quote}`;
}

function fallback(source, relativePath, reason) {
  return {
    code: source,
    warnings: [`${relativePath}: transformation skipped: ${reason}`],
    transformed: false,
  };
}

export function transformJavaScript(source, relativePath = 'JavaScript input', config = {}) {
  const lexed = lexJavaScript(source);
  if (lexed.error) return fallback(source, relativePath, lexed.error);
  const significant = lexed.tokens.filter(token => token.type !== 'comment');

  if (flattenTokens(significant).some(token => token.text === 'eval')) {
    return fallback(source, relativePath, 'eval can observe local names');
  }
  if (significant.some((token, index) => (
    token.type === 'keyword'
    && token.text === 'with'
    && significant[index + 1]?.text === '('
  ))) {
    return fallback(source, relativePath, 'with changes identifier resolution');
  }

  const analysis = config.renameLocals
    ? analyzeScopes(significant)
    : { replacements: new Map() };
  if (analysis.reason) return fallback(source, relativePath, analysis.reason);

  let output = '';
  let significantIndex = 0;
  let previous;
  let previousIsDirective = false;
  let lineBreakRequired = false;
  let cursor = 0;
  for (const token of lexed.tokens) {
    if (token.type === 'comment') {
      if (!config.compact) {
        output += source.slice(cursor, token.start);
      }
      if (!config.removeComments || token.text.startsWith('/*!')) {
        if (config.compact && output.endsWith('/')) output += ' ';
        output += token.text;
        lineBreakRequired = token.text.startsWith('//');
      } else if (!config.compact && /[\r\n]/.test(token.text)) {
        output += '\n';
      }
      cursor = token.end;
      continue;
    }

    const replacement = analysis.replacements.get(significantIndex);
    let text = replacement ?? token.text;
    const next = significant[significantIndex + 1];

    if (config.encodeStrings && token.type === 'string') {
      previousIsDirective = isDirective(token, previous, next, previousIsDirective);
      if (!previousIsDirective) {
        text = encodeString(token, previous, next, significant[significantIndex - 2]);
      }
    } else {
      previousIsDirective = false;
    }

    if (!config.compact) {
      output += source.slice(cursor, token.start);
      if (needsSpace(previous, token) && !/[\s/]$/.test(output)) output += ' ';
    } else if (lineBreakRequired || needsLineBreak(previous, token)) {
      output += '\n';
    } else if (needsSpace(previous, token)) {
      output += ' ';
    }
    lineBreakRequired = false;

    output += text;
    cursor = token.end;
    previous = token;
    significantIndex += 1;
  }
  if (!config.compact) output += source.slice(cursor);

  return { code: output, warnings: [], transformed: output !== source };
}

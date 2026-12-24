const KEYWORDS_BEFORE_REGEX = new Set([
  'await', 'case', 'default', 'delete', 'do', 'else', 'in', 'instanceof', 'new', 'of',
  'return', 'throw', 'typeof', 'void', 'yield',
]);

const DIVISION_AFTER_PUNCTUATOR = new Set([')', ']', '++', '--']);
const CONTROL_KEYWORDS = new Set(['if', 'while', 'for', 'with']);

const PUNCTUATORS = [
  '>>>=', '===', '!==', '>>>', '**=', '&&=', '||=', '??=', '<<=', '>>=',
  '=>', '==', '!=', '<=', '>=', '++', '--', '**', '&&', '||', '??', '?.',
  '<<', '>>', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '...',
];

function isIdentifierStart(character) {
  return character !== undefined && /[$_\p{ID_Start}]/u.test(character);
}

function isIdentifierPart(character) {
  return character !== undefined && /[$_\u200C\u200D\p{ID_Continue}]/u.test(character);
}

function readQuoted(source, start, quote) {
  let escaped = false;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (escaped) {
      escaped = false;
    } else if (character === '\\') {
      escaped = true;
    } else if (character === quote) {
      return index + 1;
    } else if (character === '\n' || character === '\r') {
      return -1;
    }
  }
  return -1;
}

function readRegex(source, start) {
  let escaped = false;
  let characterClass = false;

  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (character === '\n' || character === '\r') return -1;
    if (escaped) {
      escaped = false;
    } else if (character === '\\') {
      escaped = true;
    } else if (character === '[') {
      characterClass = true;
    } else if (character === ']') {
      characterClass = false;
    } else if (character === '/' && !characterClass) {
      let end = index + 1;
      while (/[a-z]/i.test(source[end] ?? '')) end += 1;
      return end;
    }
  }
  return -1;
}

function regexAllowed(previous) {
  if (!previous) return true;
  if (previous.type === 'keyword') return KEYWORDS_BEFORE_REGEX.has(previous.text);
  if (previous.type !== 'punctuator') return false;
  return previous.closesControl || !DIVISION_AFTER_PUNCTUATOR.has(previous.text);
}

// Reads a template literal and lexes every ${...} part with the same lexer,
// so nested templates, strings, and braces cannot end the literal too early.
function readTemplate(source, start) {
  const nested = [];
  let index = start + 1;

  while (index < source.length) {
    const character = source[index];
    if (character === '\\') {
      index += 2;
    } else if (character === '`') {
      return { end: index + 1, nested };
    } else if (character === '$' && source[index + 1] === '{') {
      const expression = lex(source, index + 2, true);
      if (expression.error) return { error: expression.error };
      nested.push(...expression.tokens);
      index = expression.end + 1;
    } else {
      index += 1;
    }
  }
  return { error: 'unterminated template literal' };
}

// Tokens followed by the tokens found inside their template expressions.
export function flattenTokens(tokens) {
  return tokens.flatMap(token => (
    token.nested ? [token, ...flattenTokens(token.nested)] : [token]
  ));
}

export function lexJavaScript(source) {
  const { tokens, error } = lex(source, 0, false);
  return { tokens, error };
}

function lex(source, start, insideTemplate) {
  const tokens = [];
  const parentheses = [];
  let braces = 0;
  let index = start;
  let lineBreakBefore = false;
  let previous;

  function push(type, start, end) {
    const token = {
      type,
      text: source.slice(start, end),
      start,
      end,
      lineBreakBefore,
    };
    tokens.push(token);
    if (type !== 'comment') {
      lineBreakBefore = false;
      previous = token;
    }
    return token;
  }

  while (index < source.length) {
    const character = source[index];
    const next = source[index + 1];

    if (/\s/.test(character)) {
      if (/[\n\r\u2028\u2029]/.test(character)) lineBreakBefore = true;
      index += 1;
      continue;
    }

    if (character === '/' && next === '/') {
      const start = index;
      index += 2;
      while (index < source.length && !/[\r\n]/.test(source[index])) index += 1;
      push('comment', start, index);
      if (index < source.length) lineBreakBefore = true;
      continue;
    }

    if (character === '/' && next === '*') {
      const start = index;
      const end = source.indexOf('*/', index + 2);
      if (end === -1) {
        return { tokens, error: 'unterminated block comment' };
      }
      const finish = end + 2;
      const text = source.slice(start, finish);
      push('comment', start, finish);
      if (/[\r\n]/.test(text)) lineBreakBefore = true;
      index = finish;
      continue;
    }

    if (source.startsWith('<!--', index)) {
      return { tokens, error: 'unsupported HTML-like comment' };
    }

    if (character === '`') {
      const template = readTemplate(source, index);
      if (template.error) return { tokens, error: template.error };
      push('template', index, template.end).nested = template.nested;
      index = template.end;
      continue;
    }

    if (character === '"' || character === "'") {
      const end = readQuoted(source, index, character);
      if (end === -1) return { tokens, error: 'unterminated string literal' };
      push('string', index, end);
      index = end;
      continue;
    }

    if (character === '#') {
      if (!isIdentifierStart(next)) return { tokens, error: 'invalid private identifier' };
      const start = index;
      index += 2;
      while (isIdentifierPart(source[index])) index += 1;
      push('privateIdentifier', start, index);
      continue;
    }

    if (isIdentifierStart(character)) {
      const start = index;
      index += 1;
      while (isIdentifierPart(source[index])) index += 1;
      const text = source.slice(start, index);
      const isProperty = previous?.text === '.' || previous?.text === '?.';
      const type = !isProperty && /^(?:await|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|with|yield)$/.test(text)
        ? 'keyword'
        : 'identifier';
      push(type, start, index);
      continue;
    }

    if (/\d/.test(character) || (character === '.' && /\d/.test(next))) {
      const start = index;
      index += 1;
      while (/[\w.]/.test(source[index] ?? '')) index += 1;
      push('number', start, index);
      continue;
    }

    if (character === '/') {
      if (previous?.text === '}') {
        return { tokens, error: 'ambiguous slash after a closing brace' };
      }
      if (regexAllowed(previous)) {
        const end = readRegex(source, index);
        if (end === -1) return { tokens, error: 'ambiguous or unterminated regular expression' };
        push('regex', index, end);
        index = end;
        continue;
      }
    }

    if (character === '@') return { tokens, error: 'unsupported decorator syntax' };

    if (character === '\\' || character > '\x7f') {
      return { tokens, error: 'unsupported identifier character' };
    }

    if (character === '}' && insideTemplate && braces === 0) {
      return { tokens, end: index, error: null };
    }
    if (character === '{') braces += 1;
    if (character === '}') braces -= 1;
    if (character === '(') {
      const beforeAwait = previous?.text === 'await'
        && tokens.filter(token => token.type !== 'comment').at(-2)?.text === 'for';
      parentheses.push(
        beforeAwait
        || (previous?.type === 'keyword' && CONTROL_KEYWORDS.has(previous.text)),
      );
    }

    const punctuator = PUNCTUATORS.find(value => source.startsWith(value, index))
      ?? character;
    const token = push('punctuator', index, index + punctuator.length);
    if (character === ')') token.closesControl = parentheses.pop() ?? false;
    index += punctuator.length;
  }

  if (insideTemplate) return { tokens, error: 'unterminated template literal' };
  return { tokens, error: null };
}

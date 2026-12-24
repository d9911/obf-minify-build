const RAW_TEXT_ELEMENTS = new Set(['pre', 'textarea', 'script', 'style']);
const BLOCK_ELEMENTS = new Set([
  'address', 'article', 'aside', 'blockquote', 'body', 'div', 'dl', 'fieldset',
  'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header',
  'hr', 'html', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul',
]);

// "a < b" in a text is not a tag.
function isTagStart(source, index) {
  return source[index] === '<' && /[a-z/!?]/i.test(source[index + 1] ?? '');
}

function readTag(source, start, relativePath) {
  let quote = '';

  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (character === quote) quote = '';
    } else if (character === '"' || character === "'") {
      quote = character;
    } else if (character === '>') {
      const text = source.slice(start, index + 1);
      const match = text.match(/^<\s*(\/?)\s*([a-z][\w:-]*)/i);
      return {
        end: index + 1,
        text,
        name: match?.[2]?.toLowerCase() ?? '',
        closing: match?.[1] === '/',
      };
    }
  }

  throw new Error(`${relativePath}: unterminated HTML tag`);
}

export function tokenizeHtml(source, relativePath, removeComments) {
  const tokens = [];
  let index = 0;

  while (index < source.length) {
    if (source.startsWith('<!--', index)) {
      const end = source.indexOf('-->', index + 4);
      if (end === -1) {
        throw new Error(`${relativePath}: unterminated HTML comment`);
      }
      const text = source.slice(index, end + 3);
      if (!removeComments || /^<!--\[if\b/i.test(text)) {
        tokens.push({ type: 'raw', text });
      }
      index = end + 3;
      continue;
    }

    if (isTagStart(source, index)) {
      const tag = readTag(source, index, relativePath);
      if (!tag.closing && RAW_TEXT_ELEMENTS.has(tag.name)) {
        const closingPattern = new RegExp(`</\\s*${tag.name}\\s*>`, 'ig');
        closingPattern.lastIndex = tag.end;
        const closing = closingPattern.exec(source);
        if (!closing) {
          throw new Error(`${relativePath}: unterminated <${tag.name}> element`);
        }
        const end = closing.index + closing[0].length;
        tokens.push({
          type: 'raw',
          text: source.slice(index, end),
          name: tag.name,
          closing: false,
          open: tag.text,
          content: source.slice(tag.end, closing.index),
          close: closing[0],
        });
        index = end;
        continue;
      }
      tokens.push({ type: 'tag', ...tag });
      index = tag.end;
      continue;
    }

    let end = index + 1;
    while (end < source.length && !isTagStart(source, end)) end += 1;
    tokens.push({ type: 'text', text: source.slice(index, end) });
    index = end;
  }

  return tokens;
}

// The start and the end of the document behave like a block boundary.
function isBoundary(token) {
  return !token || tagIsBlock(token);
}

export function isJavaScriptTag(open) {
  return !/\stype\s*=/i.test(open)
    || /\stype\s*=\s*["']?(?:module|text\/javascript|application\/javascript)/i
      .test(open);
}

function tagIsBlock(token) {
  return token && (token.type === 'tag' || token.type === 'raw')
    && BLOCK_ELEMENTS.has(token.name);
}

export function transformHtml(
  source,
  relativePath = 'HTML input',
  config = { compact: true, removeComments: true },
  handlers = {},
) {
  if (
    !config.compact
    && !config.removeComments
    && !handlers.css
    && !handlers.javascript
  ) return source;
  const tokens = tokenizeHtml(source, relativePath, config.removeComments);

  return tokens.map((token, index) => {
    if (token.type === 'raw' && token.name === 'style' && handlers.css) {
      return `${token.open}${handlers.css(token.content)}${token.close}`;
    }
    if (
      token.type === 'raw'
      && token.name === 'script'
      && handlers.javascript
      && isJavaScriptTag(token.open)
    ) {
      return `${token.open}${handlers.javascript(token.content)}${token.close}`;
    }
    if (token.type !== 'text') return token.text;
    if (!config.compact) return token.text;

    // Next to an inline tag a space separates words, so it must stay.
    // Non-breaking spaces are not whitespace in HTML and are never touched.
    let compact = token.text.replace(/[ \t\n\r\f]+/g, ' ');
    const afterBlock = isBoundary(tokens[index - 1]);
    const beforeBlock = isBoundary(tokens[index + 1]);
    if (compact === ' ') return afterBlock || beforeBlock ? '' : ' ';
    if (afterBlock) compact = compact.replace(/^ /, '');
    if (beforeBlock) compact = compact.replace(/ $/, '');
    return compact;
  }).join('');
}

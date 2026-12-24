const RAW_URL = /url\(\s*(?!["'\s])(?:[^)\\]|\\[\s\S])*\)/iy;

// A space before ":" is kept: "a :hover" and "a:hover" are different selectors.
function shouldSeparate(previous, next) {
  return (
    previous
    && !/[{(:,;>]/.test(previous)
    && !/[{},;>]/.test(next)
  );
}

export function transformCss(
  source,
  relativePath = 'CSS input',
  config = { compact: true, removeComments: true },
) {
  if (!config.compact && !config.removeComments) return source;

  let output = '';
  let pendingWhitespace = '';
  let index = 0;

  function flushWhitespace(next) {
    if (!pendingWhitespace) return;
    if (!config.compact) output += pendingWhitespace;
    else if (shouldSeparate(output.at(-1), next)) output += ' ';
    pendingWhitespace = '';
  }

  while (index < source.length) {
    const character = source[index];

    if (character === '"' || character === "'") {
      let end = index + 1;
      while (end < source.length && source[end] !== character) {
        end += source[end] === '\\' ? 2 : 1;
      }
      if (end >= source.length) {
        throw new Error(`${relativePath}: unterminated CSS string`);
      }
      flushWhitespace(character);
      output += source.slice(index, end + 1);
      index = end + 1;
      continue;
    }

    if (character === '/' && source[index + 1] === '*') {
      const end = source.indexOf('*/', index + 2);
      if (end === -1) {
        throw new Error(`${relativePath}: unterminated CSS comment`);
      }
      const comment = source.slice(index, end + 2);
      index = end + 2;
      if (!config.removeComments || comment.startsWith('/*!')) {
        flushWhitespace('/');
        output += comment;
      } else if (
        !pendingWhitespace
        && /[\w-]/.test(output.at(-1) ?? '')
        && /[\w-]/.test(source[index] ?? '')
      ) {
        // The comment is the only separator between two values.
        output += '/**/';
      }
      continue;
    }

    if (/\s/.test(character)) {
      pendingWhitespace += character;
      index += 1;
      continue;
    }

    flushWhitespace(character);

    RAW_URL.lastIndex = index;
    const url = RAW_URL.exec(source);
    if (url) {
      output += url[0];
      index += url[0].length;
      continue;
    }

    if (character === '\\') {
      output += source.slice(index, index + 2);
      index += 2;
      continue;
    }

    if (config.compact && character === '}' && /(?<!\\);$/.test(output.slice(-2))) {
      output = output.slice(0, -1);
    }
    output += character;
    index += 1;
  }

  if (config.compact) return output.trim();
  return output + pendingWhitespace;
}

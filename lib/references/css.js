import { resolveManifestReference } from './paths.js';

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

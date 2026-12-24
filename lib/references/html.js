import { isJavaScriptTag, tokenizeHtml } from '../transform/html.js';
import { rewriteCssReferences } from './css.js';
import { rewriteJavaScriptReferences } from './javascript.js';
import { rewriteJsonReferences } from './json.js';
import { resolveManifestReference } from './paths.js';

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

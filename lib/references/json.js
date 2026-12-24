import { resolveManifestReference } from './paths.js';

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

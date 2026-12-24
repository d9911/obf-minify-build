import path from 'node:path/posix';

export function isRemoteReference(reference) {
  return (
    reference.startsWith('//')
    || reference.startsWith('#')
    || /^[a-z][a-z\d+.-]*:/i.test(reference)
  );
}

function splitReference(reference) {
  const match = reference.match(/^([^?#]*)(.*)$/);
  return { pathname: match[1], suffix: match[2] };
}

function decodePath(pathname) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

// Path from the source root to a local file, or null for a remote reference.
export function resolveLocalReference(ownerPath, reference) {
  const { pathname } = splitReference(reference);
  if (!pathname || isRemoteReference(reference)) return null;
  const decodedPath = decodePath(pathname);
  return path.normalize(
    decodedPath.startsWith('/')
      ? decodedPath.slice(1)
      : path.join(path.dirname(ownerPath), decodedPath),
  );
}

// basePath is the file that will hold the reference. It differs from ownerPath
// when a stylesheet or a script moves into an HTML document.
export function resolveManifestReference(
  ownerPath,
  reference,
  manifest,
  basePath = ownerPath,
) {
  const target = resolveLocalReference(ownerPath, reference);
  if (target === null) return null;
  const { pathname, suffix } = splitReference(reference);
  const rootRelative = pathname.startsWith('/');
  const hashedTarget = manifest[target];
  if (!hashedTarget) return null;

  let rewritten = rootRelative
    ? `/${hashedTarget}`
    : path.relative(path.dirname(basePath), hashedTarget);
  if (!rootRelative && !rewritten.startsWith('.')) rewritten = `./${rewritten}`;
  if (decodePath(pathname) !== pathname) rewritten = encodeURI(rewritten);
  return `${rewritten}${suffix}`;
}

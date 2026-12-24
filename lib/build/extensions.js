// Images are copied as they are and get hashed names.
export const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.svg',
  '.webp',
]);

export const HASHED_EXTENSIONS = new Set(['.css', '.js', ...IMAGE_EXTENSIONS]);

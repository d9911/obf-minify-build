const KILOBYTE = 1000;

function formatSize(bytes) {
  return bytes < KILOBYTE ? `${bytes} B` : `${(bytes / KILOBYTE).toFixed(1)} kB`;
}

function formatChange({ source, output }) {
  const percent = Math.round((output / source - 1) * 100);
  return `${percent > 0 ? '+' : ''}${percent}%`;
}

/** Lines for the terminal after a successful build. */
export function describeBuild({ files, sizes, outputDir }, options) {
  const total = Object.values(files).reduce((sum, count) => sum + count, 0);
  const lines = [`Build complete: ${total} files → ${outputDir}`];
  if (sizes.source === 0) return lines;

  lines.push(
    `HTML, CSS, JS: ${formatSize(sizes.source)} → ${formatSize(sizes.output)}`
    + ` (${formatChange(sizes)})`,
  );
  // Inlined files are written twice, inside the page and next to it.
  const isInlined = options.inlineCss || options.inlineJs || options.inlineAll;
  if (sizes.output > sizes.source && !isInlined && !options.skipObfuscation) {
    lines.push('The code has grown: encoded strings take more space. Try --skip-obfuscation');
  }
  return lines;
}

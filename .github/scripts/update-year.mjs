// Updates the last year of the project ("2024–2026") in the README files and in LICENSE.
// Usage: node .github/scripts/update-year.mjs [year]  (run from the repository root, no dependencies)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const year = process.argv[2] ?? String(new Date().getUTCFullYear());
if (!/^20\d\d$/.test(year)) throw new Error(`Invalid year: ${year}`);

const pages = [
  'README.md',
  'LICENSE',
  ...readdirSync('docs')
    .filter(name => /^README\.\w+\.md$/.test(name))
    .map(name => `docs/${name}`),
];

for (const page of pages) {
  const before = readFileSync(page, 'utf8');
  const after = before.replace(
    /^(\s*(?:©|Copyright \(C\)) \d{4}[–-])\d{4}\b/gm,
    (_, start) => start + year,
  );
  if (after === before) continue;
  writeFileSync(page, after);
  console.log(`${page}: ${year}`);
}

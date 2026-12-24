// Prints the CHANGELOG section of the version from package.json.
// Stops when the pushed tag does not match that version.
// Usage: node .github/scripts/release-notes.mjs v0.0.5  (run from the repository root)
import { readFileSync } from 'node:fs';

const { name, version } = JSON.parse(readFileSync('package.json', 'utf8'));
const tag = process.argv[2];
if (tag !== `v${version}`) throw new Error(`Tag ${tag} does not match version ${version}`);

const section = readFileSync('CHANGELOG.md', 'utf8')
  .split(/^## /m)
  .find(part => part.startsWith(`[${version}]`));
if (!section) throw new Error(`CHANGELOG.md has no section for ${version}`);

const notes = section.slice(section.indexOf('\n')).trim();
const archive = `https://github.com/${process.env.GITHUB_REPOSITORY ?? 'd9911/obf-minify-build'}`
  + `/releases/download/${tag}/${name}-${version}.tgz`;
console.log(`${notes}

### Install

\`\`\`bash
npm install --save-dev ${name}@${version}
# or the archive from this release
npm install --save-dev ${archive}
\`\`\``);

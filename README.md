<p align="center"><img src="src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><b>English</b> · <a href="docs/README.es.md">Español</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.pt.md">Português</a> · <a href="docs/README.ro.md">Română</a> · <a href="docs/README.uk.md">Українська</a> · <a href="docs/README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Builds a static site for publishing: compresses HTML, CSS and JavaScript, gives every file a hashed name and fixes all links to it. One command, no dependencies.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/"><b>Try it in the browser</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm package</a> · <a href="docs/API.md">API</a> · <a href="docs/EXAMPLES.md">Examples</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="https://d9911.org/">Author’s site</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="docs/demo.gif" width="900" alt="The command builds a small site, the files get hashed names, and the code becomes shorter"></p>

## What it can do

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Compresses</h3>removes comments and spaces from HTML, CSS and JavaScript, including code inside the page</td>
<td width="33%" valign="top"><h3>🔗 Hashes and links</h3><code>app.js</code> becomes <code>app.90dc6c31.js</code>, and links in HTML, CSS, imports and the web manifest follow</td>
<td width="33%" valign="top"><h3>♻️ Honest cache</h3>when a file changes, the files that refer to it get new names too, so browsers never mix versions</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Light obfuscation</h3>encodes strings and shortens local names</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compiles <code>.ts</code> files if TypeScript is installed in your project</td>
<td width="33%" valign="top"><h3>📄 One file</h3>puts CSS and JavaScript inside the HTML when you ask for it</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Careful</h3>code it cannot read safely stays as it was, and you see a warning</td>
<td width="33%" valign="top"><h3>📦 No dependencies</h3>installs one package that needs only Node.js</td>
<td width="33%" valign="top"><h3>🧰 Command and API</h3>works from the terminal, npm scripts and your own code</td>
</tr>
</table>

## Quick start

You need Node.js 18 or newer. The site is in the <code>src</code> folder, the result goes to <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

For every day, add the command to <code>package.json</code>:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## Before and after

A real result of the command above:

```js
// src/js/app.js
import { price } from './price.js';

// Adds the tax to the price
function withTax(amount) {
  const tax = amount * 0.21;
  return amount + tax;
}

document.querySelector('#total').textContent = withTax(price);
```

```js
// dist/js/app.90dc6c31.js
import{price}from'./price.a718d43f.js';function withTax(_a){const _b=_a*0.21;return _a+_b;}
document.querySelector('\x23\x74\x6f\x74\x61\x6c').textContent=withTax(price);
```

## Options

| Option | What it does |
|---|---|
| <code>--src &lt;dir&gt;</code> | folder with the source files, <code>src</code> by default |
| <code>--out &lt;dir&gt;</code> | folder for the result, <code>build</code> by default; <b>it is deleted and created again on every build</b> |
| <code>--inline-css</code> | put local styles inside the HTML |
| <code>--inline-js</code> | put local scripts inside the HTML |
| <code>--inline-all</code> | both at once |
| <code>--generate-index</code> | create a simple <code>index.html</code> if there is no HTML |
| <code>--no-hash</code> | keep all file names; needed for sites with a service worker |
| <code>--no-hash-for &lt;list&gt;</code> | keep the names of files whose path contains one of the words, for example <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | only compress JavaScript, without encoding and renaming |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | the same for files whose path contains one of the words, for example <code>vendor,jquery</code> |
| <code>--version, --help</code> | version and help |

## From your own code

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

All options are in the <a href="docs/API.md">API description</a>.

## Settings

Put <code>obfuscator.json</code> next to your <code>package.json</code> if you want to switch something off. Everything is on by default:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## How much smaller

Measured with version 0.0.5 on files from npm, before gzip:

| File | Before | <code>--skip-obfuscation</code> | Default |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Encoded strings take more space. A site with a lot of text can even become larger. If size matters more than obfuscation, use <code>--skip-obfuscation</code>.

## Good to know

- Obfuscation only makes code harder to read. It does not protect it: never keep passwords or keys in a site.
- Hashed names go to CSS, JS, PNG, JPG, GIF, SVG and WebP files. Paths written as plain strings, such as <code>fetch('img/a.png')</code> or <code>new Worker('w.js')</code>, are not changed, so such files will not be found. The build warns you about them; <code>--no-hash-for</code> keeps their names, and a site with a service worker needs <code>--no-hash</code>. JSON, fonts and other files keep their names.
- TypeScript is compiled without type checking; run <code>tsc --noEmit</code> for that. <code>.tsx</code> is not supported, and imports need the <code>.js</code> ending.
- Files with <code>eval</code>, <code>with</code> or decorators are published without compression, with a warning.

## Development

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | tests of the engine |
| `npm run test:e2e` | a built application in a real browser; run <code>npx playwright install chromium</code> once |
| `npm run lint` | code style |
| `npm run build` | build of the demo page from <code>src/</code> |

More about the checks: <a href="docs/TESTING.md">docs/TESTING.md</a>. Something does not work: <a href="docs/TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a>.

## Structure

```text
bin/              the command
lib/              the engine: build() and the steps of a build
lib/transform/    compression of HTML, CSS and JavaScript
src/, tools/      demo page
test/             tests
docs/             documentation, translations of this page, archive
.github/          checks on every push
```

## Author and licence

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. The project is distributed under the <a href="LICENSE">GNU GPL v3</a>.

Found a problem? <a href="https://github.com/d9911/obf-minify-build/issues">Report it</a>.

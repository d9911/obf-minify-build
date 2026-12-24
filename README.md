<p align="center"><img src="src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><b>English</b> · <a href="docs/README.es.md">Español</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.pt.md">Português</a> · <a href="docs/README.ro.md">Română</a> · <a href="docs/README.uk.md">Українська</a> · <a href="docs/README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Builds a static site for publishing: compresses HTML, CSS and JavaScript, gives every file a hashed name and fixes all links to it. One command, no dependencies.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/"><b>Try it in the browser</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm package</a> · <a href="docs/GUIDE.md">Guide</a> · <a href="CHANGELOG.md">Changelog</a> · <a href="https://d9911.org/">Author’s site</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="docs/demo.gif" width="900" alt="The command builds a small site, the files get hashed names, and the code becomes shorter"></p>

## ✨ What it can do

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Compresses</h3>removes comments and spaces from HTML, CSS and JavaScript, including code inside the page</td>
<td width="33%" valign="top"><h3>🔗 Hashes and links</h3><code>app.js</code> becomes <code>app.90dc6c31.js</code>, and links in HTML, CSS, imports and the web manifest follow</td>
<td width="33%" valign="top"><h3>♻️ Honest cache</h3>when a file changes, the files that refer to it get new names too, so browsers never mix versions</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Local preview</h3><code>--serve</code> shows the finished site at a local address and builds it again when you change a file</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compiles <code>.ts</code> files if TypeScript is installed in your project</td>
<td width="33%" valign="top"><h3>🛟 Careful</h3>code it cannot read safely stays as it was, and you see a warning</td>
</tr>
</table>

## 🚀 Quick start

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

## 🎛️ Options

| Option | What it does |
|---|---|
| <code>--src &lt;dir&gt;</code> | folder with the source files, <code>src</code> by default |
| <code>--out &lt;dir&gt;</code> | folder for the result, <code>build</code> by default; <b>it is deleted and created again on every build</b> |
| <code>--watch</code> | build again after every change |
| <code>--serve</code> | show the finished site in the browser and build again after every change |
| <code>--port &lt;number&gt;</code> | port for <code>--serve</code>, <code>8080</code> by default |
| <code>--inline-css</code> | put local styles inside the HTML |
| <code>--inline-js</code> | put local scripts inside the HTML |
| <code>--inline-all</code> | both at once |
| <code>--generate-index</code> | create a simple <code>index.html</code> if there is no HTML |
| <code>--no-hash</code> | keep all file names; needed for sites with a service worker |
| <code>--no-hash-for &lt;list&gt;</code> | keep the names of files whose path contains one of the words, for example <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | only compress JavaScript, without encoding and renaming |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | the same for files whose path contains one of the words, for example <code>vendor,jquery</code> |
| <code>--version, --help</code> | version and help |

## 🧩 From your own code

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

More options, limits and answers to common errors are in the <a href="docs/GUIDE.md">guide</a>.

## 📉 How much smaller

Measured with version 0.0.5 on files from npm, before gzip:

| File | Before | <code>--skip-obfuscation</code> | Default |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Encoded strings take more space. A site with a lot of text can even become larger. If size matters more than obfuscation, use <code>--skip-obfuscation</code>.

## 📌 Good to know

- Obfuscation only makes code harder to read. It does not protect it: never keep passwords or keys in a site.
- Hashed names go to CSS, JS, PNG, JPG, GIF, SVG and WebP files. Paths written as plain strings, such as <code>fetch('img/a.png')</code> or <code>new Worker('w.js')</code>, are not changed, so such files will not be found. The build warns you about them; <code>--no-hash-for</code> keeps their names, and a site with a service worker needs <code>--no-hash</code>. JSON, fonts and other files keep their names.
- TypeScript is compiled without type checking; run <code>tsc --noEmit</code> for that. <code>.tsx</code> is not supported, and imports need the <code>.js</code> ending.
- Files with <code>eval</code>, <code>with</code> or decorators are published without compression, with a warning.

## 🛠️ Development

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | the example from <code>examples/task-list</code> at a local address |
| `npm test` | tests of the engine |
| `npm run test:e2e` | a built application in a real browser; run <code>npx playwright install chromium</code> once |
| `npm run lint` | code style |

## 🧪 Technologies and licences

| Tool | What it does here | Licence |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | compiles <code>.ts</code> files and checks the types; installed only if you need it | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | opens the built example in a real browser | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | checks the JavaScript of the project | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | checks the CSS | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | checks the HTML | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | builds the project page again while it is being edited | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | text of the project page | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | code on the project page | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

The npm package contains only its own code. The tools above are needed only for development, and the fonts are used only on the project page; their licence texts are in <a href="src/fonts">src/fonts</a>.

## ⚖️ Author and licence

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. The project is distributed under the <a href="LICENSE">GNU GPL v3</a>.

<a href="LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>

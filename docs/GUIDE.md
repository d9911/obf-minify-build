# Guide

The options of the command are in the [README](../README.md) and in
`npx obf-minify-build --help`.

## From your own code

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist', noHashFor: ['sw.js'] });
```

The options have the same names as in the command, in camelCase: `inlineAll`,
`noHash`, `skipObfuscationFor`. Lists are arrays. `cwd` sets the folder that `src` and
`out` are relative to. Your editor shows every option and field of the result.

The package is an ES module: use `import`, not `require()`.

## Turning things off

Put `obfuscator.json` next to your `package.json`. Everything is on by default:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Which links are fixed

| Where | What |
| --- | --- |
| HTML | `src`, `href`, `poster`, `srcset`, `<object data>`, `style`, import maps |
| CSS | `url()`, `@import` |
| JavaScript | `import`, `export … from`, `import('./file.js')` |
| `.webmanifest` | `src` of icons and screenshots |

## When something goes wrong

**A file loaded with `fetch()` or `new Worker()` returns 404.** The path is an
ordinary string, so it still has the old name. Keep the name with
`--no-hash-for img/`.

**The site does not work offline any more.** A service worker lists files by name.
Build with `--no-hash`.

**The code has grown.** Encoded strings take more space. Add `--skip-obfuscation`.

**"TypeScript input found".** Run `npm install --save-dev typescript`.

**"Port 8080 is busy".** In a terminal the command offers to stop the program that
uses the port. In a script choose another port with `--port`.

**"Output directory must not…".** The result folder is deleted before every build, so
it cannot be the source folder, contain it, or be inside it.

**"transformation skipped".** The code has something that cannot be changed safely,
such as `eval`. The file is published as it is.

## Releasing a new version

1. Change the version in `package.json` and describe it in `CHANGELOG.md`.
2. Push to `main` and wait for a green Check.
3. Push the tag, for example `v0.0.7`. GitHub makes the release and publishes it to npm
   and GitHub Packages.

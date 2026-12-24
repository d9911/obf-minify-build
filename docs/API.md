# API and configuration

## `build(options)`

```js
import { build } from 'obf-minify-build';

const result = await build(options);
```

`build()` is asynchronous and rejects with an `Error` for invalid input.

| Option               | Type       | Default         | Meaning                                            |
| -------------------- | ---------- | --------------- | -------------------------------------------------- |
| `src`                | `string`   | `"src"`         | Source directory relative to the working directory |
| `out`                | `string`   | `"build"`       | Output directory relative to the working directory |
| `inlineCss`          | `boolean`  | `false`         | Inline local stylesheet references                 |
| `inlineJs`           | `boolean`  | `false`         | Inline local external scripts                      |
| `inlineAll`          | `boolean`  | `false`         | Enable both inline modes                           |
| `generateIndex`      | `boolean`  | `false`         | Create a basic English index when no HTML exists   |
| `noHash`             | `boolean`  | `false`         | Keep all file names                                |
| `noHashFor`          | `string[]` | `[]`            | Keep names of files whose path contains a value    |
| `skipObfuscation`    | `boolean`  | `false`         | Minify JavaScript without encoding or renaming     |
| `skipObfuscationFor` | `string[]` | `[]`            | The same for paths containing one of the values    |
| `cwd`                | `string`   | `process.cwd()` | Base for paths and optional peer resolution         |

The result:

```js
{
  sourceDir: '/absolute/path/to/src',
  outputDir: '/absolute/path/to/dist',
  files: { html: 1, css: 1, js: 1, assets: 1, copied: 0 },
  manifest: { 'js/app.js': 'js/app.e5f6a7b8.js' },
  warnings: []
}
```

## Safety rules

The source must exist and be a directory. Source and output cannot be equal,
nested inside one another, or arranged so that deleting old output could delete
source files. The output cannot be the working directory or contain it.

The output directory is recreated only after all files have been transformed, so
a failed build keeps the previous result. The source is never modified.

`.git`, `.gitkeep`, `.keep`, `.DS_Store`, `Thumbs.db`, and `desktop.ini` are not
copied to the output.

## Transform order

1. Discover source files.
2. Prefer `.ts` over matching `.js` and compile it to JavaScript.
3. Transform CSS, JavaScript, and HTML, including inline scripts and styles.
4. Optionally inline local CSS/JavaScript references.
5. Calculate hashed names for CSS, JavaScript, and supported images.
6. Rewrite local references to the hashed names.
7. Recreate the output directory and write the files.

The filename uses the first eight lowercase hexadecimal characters of a SHA-256
digest. The digest covers the file and every local file it refers to, so a
changed module also renames the modules that import it.

## Rewritten references

| Where | What |
| --- | --- |
| HTML | `src`, `href`, `poster`, `srcset`, `<object data>`, `style`, import maps |
| CSS, `<style>` | `url()`, `@import` |
| JavaScript, `<script>` | static `import`/`export … from`, `import()` with a plain string |
| `.webmanifest` | `src` of icons and screenshots |

Paths in other JavaScript strings, for example in `fetch()`, `new Worker()`, or
`serviceWorker.register()`, stay unchanged. When such a path points to a renamed
file, the build adds a warning. Keep the name with `noHashFor`. A service worker
usually lists many files, so a site with one needs `noHash`.

## Inlining

Relative paths inside inlined files are recalculated for the HTML document. A
stylesheet keeps its `media` attribute and a module stays a module. A classic
script with `defer` moves to the end of `<body>`, because browsers ignore
`defer` on inline scripts.

## Local and remote references

Relative paths are local. `http:`, `https:`, other URI schemes, `//`, `data:`,
and fragment-only references are not opened as files. Missing local references
requested for inlining remain in HTML and are reported in `result.warnings`.

## TypeScript

Install `typescript` as a dev dependency when `.ts` input is used. The compiler
is resolved from `cwd`. `.ts` emits `.js`, while `.tsx`, declaration emission,
project references, source maps, and full type checking are outside this release.

## `obfuscator.json`

The native engine accepts four boolean keys: `compact`, `removeComments`,
`encodeStrings`, and `renameLocals`. Unknown or legacy upstream options stop the
build with an actionable error. Ambiguous JavaScript is emitted unchanged and
reported through `result.warnings`.

## Make

`Makefile` is an optional wrapper around:

```bash
node bin/cli.js --src "$SRC_DIR" --out "$BUILD_DIR"
```

It does not provide a separate build mode.

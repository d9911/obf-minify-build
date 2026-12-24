# Changelog

## [0.0.6] - 2026-12-24

- `--serve` shows the finished site and builds it again when you change a file.
  `--port` changes the port. When the port is busy, the command says which program
  uses it and offers to stop that program.
- `--watch` does the same without the server.
- Every build shows the size of the code before and after. In the API it is
  `result.sizes`.
- Editors and TypeScript know the options and the result of `build()`.
- `npm run example` opens a small application built with the package.
- The package is also in GitHub Packages as `@d9911/obf-minify-build`.
- One short guide replaces four documents.

## [0.0.5] - 2026-12-24

The first stable version. Earlier versions could break working code.

- JavaScript without semicolons, nested template literals, and regular expressions
  after `if` are no longer broken.
- Spaces between words and tags such as `<b>` are kept, and `.a :hover` stays
  different from `.a:hover`.
- Links are fixed in `srcset`, `style`, inline code, import maps, and web manifests.
- When a file changes, the files that use it get new names too.
- `--inline-css` and `--inline-js` keep images and modules working.
- `--no-hash` and `--no-hash-for` keep file names.
- A failed build no longer deletes the previous result.

## [0.0.4-rc.4] - 2026-07-23

- TypeScript files are compiled when TypeScript is installed.
- The package has its own engine and no dependencies.
- Links to hashed files are fixed in imports and CSS.

## [0.0.4-rc.1] - 2025-09-11

- The command passes its options to the build.
- Files get hashed names.

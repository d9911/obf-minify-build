# Changelog

## [0.0.5] - 2026-12-24

The first stable release of the Node.js engine: one engine for the command and
the API, without Make, shell utilities, or production dependencies.

### Added

- `--no-hash` keeps all file names. Sites with a service worker need it.
- `--no-hash-for` keeps the names of the listed files.
- A warning when an ordinary string in JavaScript still uses the old name of a
  renamed file.

### Fixed

- JavaScript without semicolons no longer turns into broken code.
- Nested template literals, regular expressions after conditions, and numbers
  followed by a method keep their meaning.
- Local names are no longer renamed outside their block, in method names, or
  when a name with `$` is used in a template literal.
- `import()` paths are rewritten to the hashed names again.
- CSS: `.a :hover` stays different from `.a:hover`; strings and raw URLs are
  never changed.
- HTML: spaces between words and inline tags are kept; `<` in a text and a
  backslash in an attribute no longer stop the build.
- References in `srcset`, `poster`, `style`, unquoted attributes, inline scripts
  and styles, import maps, and web manifests are rewritten.
- `--inline-css` and `--inline-js` recalculate relative paths and keep `media`,
  `type="module"`, and the order of deferred scripts.
- Paths use `/` on every platform, so nested files should also work on Windows.
- `skipObfuscation` applies to inline scripts and is no longer called deprecated.

### Changed

- A changed file also renames the files that refer to it.
- The previous output is deleted only after a successful transformation.
- An output directory that contains the working directory is rejected.
- Service files such as `.DS_Store` and `.gitkeep` are not copied.
- The project page is new: it compresses your code in the browser with the engine
  of the package.
- README is available in nine languages. Translations are in `docs/` and are no
  longer part of the npm package.

## [0.0.4-rc.4] - 2026-07-23

- Add automatic `.ts` to `.js` compilation through an optional TypeScript peer.
- Prefer `.ts` when matching TypeScript and JavaScript sources both exist.
- Remove all third-party production dependencies.
- Replace dependency-backed transforms with conservative built-in transforms.
- Add original JavaScript lexing, minification, string encoding, and
  conservative local identifier renaming.
- Restore a strict four-option `obfuscator.json` for the native engine.
- Remove strong JavaScript obfuscation claims and document the security boundary.
- Keep JavaScript-only builds functional without TypeScript.
- Rewrite hashed static and dynamic ES-module references.
- Rewrite hashed CSS `@import` and `url()` references.
- Add a packed-tarball Chromium E2E test with a realistic Vanilla TypeScript SPA.
- Verify JS-only and missing-TypeScript consumers from the packed artifact.

## [0.0.4-rc.1] - 2025-09-11

- chore(release): prepare release 0.0.4-rc.1
- docs: add full docs and examples
- fix(cli): pass args to build; make Makefile respect params
- feat(test): add test-all.sh and npm test scripts
- fix(i18n): remove inline translations, restore src/i18n JSON loader
- misc: assets hashing, HTML handling, obfuscator config

Description: `docs/archive/releases/0.0.4-rc.1.md`

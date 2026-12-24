# Testing and release checks

## Local checks

```bash
npm install
npm test
npm run test:e2e
npm run lint
npm run build
npm pack --dry-run
```

The tests use operating-system temporary directories. They do not delete the
repository's `build/`, `dist/`, or tracked fixture placeholders.

The browser suite is separate from `npm test` and requires a local Chromium installation managed by the
development-only Playwright package:

```bash
npx playwright install chromium
npm run test:e2e
```

The E2E suite creates an npm tarball, installs that exact `.tgz` in an isolated
consumer, installs TypeScript from the repository's already resolved
development package, invokes the consumer-local CLI, and serves the output on
an ephemeral loopback port.

## Coverage

- asynchronous API results and failures;
- path validation and directories containing spaces;
- HTML/CSS minification;
- TypeScript-to-JavaScript compilation;
- native JavaScript lexing, minification, string encoding, safe local renaming,
  and unchanged-output fallback;
- content hashing and HTML reference rewriting;
- static and dynamic ES-module hash rewriting;
- CSS `@import` and `url()` hash rewriting;
- inline CSS/JavaScript and missing-reference warnings;
- CLI parsing, help, version, and exit codes;
- optional Make delegation;
- tarball contents, clean installation, CLI execution, and ESM import.
- packed Vanilla TypeScript SPA execution in Chromium;
- JSON fetch, DOM events, `localStorage`, images, computed CSS, HTTP failures,
  uncaught page errors, and browser console errors.

## Runtime matrix

`.github/workflows/check.yml` runs the tests on every push: Node.js 18, 20, 22,
and 24 on Ubuntu, and Node.js 22 on Windows. `check-macos.yml` runs the same tests
on macOS once a month and by hand: free macOS runners can be unavailable for a
long time, and that must not block a push. The linters and the
browser test run on Ubuntu. Do not call an environment verified before its job
has passed.

### Local verification of `0.0.5` on 2026-12-24

| Check | Environment | Result |
| --- | --- | --- |
| Engine, API, CLI, Make, and package tests | Linux, Node.js 18.20.8, 20.20.2, 22.24.0, 24.24.0 | 69/69 on each |
| Packed TypeScript application | Linux, Node.js 22.24.0, Chromium | passed |
| Syntax tree and variable bindings before and after | 6,846 JavaScript files from npm packages | 0 differences; 28 files left unchanged with a warning |
| Seven published sites, original and built, with clicks and typing | Linux, Chromium | no new page errors; five sites have the same text and styles, two show random or changing content |
| Three sites with a service worker, built with `--no-hash` | Linux, Chromium | open without a network |

The sites: ColorFlow, Dice, DigitRoller, IconForge, KeyChameleon, MarkMirror,
and TextAnalyzer.

GitHub Actions passed the same tests on Windows (Node.js 22) and on Ubuntu
(Node.js 18, 20, 22, and 24) for the commit of the release. macOS was not checked:
no runner was available.

## Release sequence

1. Change the version in `package.json` and add its section to `CHANGELOG.md`.
2. Push to `main` and wait until the Check workflow passes.
3. Push the tag `v<version>`. The Release workflow repeats the checks and creates
   a GitHub release with the npm archive and its checksum.
4. Publish the same version to npm by hand.

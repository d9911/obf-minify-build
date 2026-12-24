import assert from 'node:assert/strict';
import test from 'node:test';
import { inlineResources } from '../lib/build/inline.js';

const files = new Map([
  ['css/app.css', 'a{background:url(../img/a.svg)}'],
  ['js/app.js', 'import "./store.js";import "lodash";'],
  ['js/late.js', 'window.end="</script>";'],
]);
const options = { inlineCss: true, inlineJs: true };

test('inlined files keep media, module type, and correct relative paths', () => {
  const warnings = [];
  const html = inlineResources(
    'index.html',
    '<link rel="stylesheet" media="print" href="css/app.css">'
      + '<script type="module" src="js/app.js"></script>',
    files,
    options,
    warnings,
  );

  assert.equal(
    html,
    '<style media="print">a{background:url(./img/a.svg)}</style>'
      + '<script type="module">import "./js/store.js";import "lodash";</script>',
  );
  assert.deepEqual(warnings, []);
});

test('an inlined deferred script runs after the page content', () => {
  assert.equal(
    inlineResources(
      'index.html',
      '<head><script defer src="js/late.js"></script></head><body><p>Text</p></body>',
      files,
      options,
      [],
    ),
    '<head></head><body><p>Text</p><script>window.end="<\\/script>";</script></body>',
  );
});

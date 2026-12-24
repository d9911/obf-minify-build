import { createCopyCode } from '../features/copy-code/index.js';
import { createDesignPrompt } from '../features/design-prompt/index.js';
import { createLanguage } from '../features/language/index.js';
import { createPlayground } from '../features/playground/index.js';

let playground;
const language = createLanguage({
  select: document.querySelector('#language'),
  onChange: value => playground.setLanguage(value),
});
const { translate } = language;

playground = createPlayground({
  root: document.querySelector('#try'),
  translate,
});
createCopyCode({ translate });
createDesignPrompt({ translate });

playground.start();
language.start().catch(console.error);
document.querySelector('[data-current-year]').textContent = new Date().getFullYear();

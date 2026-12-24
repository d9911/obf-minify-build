const RESULT_VISIBLE_MS = 2000;

export function createCopyCode({ translate, root = document }) {
  for (const button of root.querySelectorAll('[data-copy]')) {
    const code = button.parentElement.querySelector('code');
    let timer;

    button.addEventListener('click', async () => {
      let key = 'copied';
      try {
        await navigator.clipboard.writeText(code.textContent);
      } catch {
        // Without clipboard access the text is selected, ready for the keyboard.
        getSelection().selectAllChildren(code);
        key = 'copy';
      }
      button.textContent = translate(key);
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = translate('copy');
      }, RESULT_VISIBLE_MS);
    });
  }
}

const MAX_GAP_MS = 600;
const RESULT_VISIBLE_MS = 3000;

async function loadDesign() {
  const response = await fetch(new URL('./design.md', import.meta.url));
  if (!response.ok) throw new Error(`design.md: HTTP ${response.status}`);
  return new Blob([await response.text()], { type: 'text/plain' });
}

/** Unmarked shortcut of the site owner: two quick presses on the footer icon copy the design. */
export function createDesignPrompt({ translate, root = document }) {
  const status = root.querySelector('[data-design-status]');
  let previousPressAt = -Infinity;
  let timer;

  root.querySelector('[data-design-spot]').addEventListener('click', async ({ timeStamp }) => {
    const isSecond = timeStamp - previousPressAt < MAX_GAP_MS;
    previousPressAt = isSecond ? -Infinity : timeStamp;
    if (!isSecond) return;
    try {
      // The clipboard gets a promise, because Safari forbids writing after an await.
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': loadDesign() })]);
    } catch (error) {
      console.error(error);
      return;
    }
    status.textContent = translate('copied');
    clearTimeout(timer);
    timer = setTimeout(() => {
      status.textContent = '';
    }, RESULT_VISIBLE_MS);
  });
}

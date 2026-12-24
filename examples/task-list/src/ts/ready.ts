/** Loaded only when the whole list is done, so the first visit stays light. */
export function showReady(target: HTMLElement): void {
  const heading = document.createElement('h2');
  heading.textContent = 'Everything is ready. Build the site:';
  const command = document.createElement('code');
  command.textContent = 'npx obf-minify-build --src src --out dist';
  target.replaceChildren(heading, command);
}

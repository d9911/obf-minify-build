import { loadTasks, saveTasks, type Task } from './store.js';

function find<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`No element for ${selector}`);
  return element;
}

const list = find<HTMLUListElement>('.tasks');
const empty = find('.empty');
const ready = find('.ready');
const progress = find('.progress__text');
const bar = find('[data-role="bar"]');
const form = find<HTMLFormElement>('.new-task');
const titleInput = find<HTMLInputElement>('#title');
const filter = find('[data-role="filter"]');

let tasks: Task[] = [];
let shown = 'all';

function createRow(task: Task): HTMLLIElement {
  const row = document.createElement('li');
  row.className = task.done ? 'task task--done' : 'task';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.done;
  checkbox.dataset.id = String(task.id);
  const title = document.createElement('span');
  title.textContent = task.title;
  const label = document.createElement('label');
  label.append(checkbox, title);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = 'Delete';
  remove.setAttribute('aria-label', `Delete: ${task.title}`);
  remove.addEventListener('click', () => {
    update(tasks.filter(other => other.id !== task.id));
    titleInput.focus();
  });

  row.append(label, remove);
  return row;
}

async function render(): Promise<void> {
  const done = tasks.filter(task => task.done).length;
  const visible = tasks.filter(task => (
    shown === 'all' || task.done === (shown === 'done')
  ));
  list.replaceChildren(...visible.map(createRow));
  empty.hidden = visible.length > 0;
  progress.textContent = `${done} of ${tasks.length} done`;
  bar.style.setProperty('--share', `${tasks.length ? (done / tasks.length) * 100 : 0}%`);

  if (tasks.length === 0 || done < tasks.length) {
    ready.replaceChildren();
    return;
  }
  const { showReady } = await import('./ready.js');
  // The list may have changed while the module was loading.
  if (tasks.every(task => task.done)) showReady(ready);
}

function update(next: Task[]): void {
  tasks = next;
  saveTasks(tasks);
  void render();
}

list.addEventListener('change', event => {
  const { checked, dataset } = event.target as HTMLInputElement;
  const id = Number(dataset.id);
  update(tasks.map(task => (task.id === id ? { ...task, done: checked } : task)));
  // The rows are new after the update, so the focus returns to the same task.
  list.querySelector<HTMLInputElement>(`[data-id="${id}"]`)?.focus();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  const id = Math.max(0, ...tasks.map(task => task.id)) + 1;
  update([...tasks, { id, title, done: false }]);
  form.reset();
});

filter.addEventListener('change', event => {
  shown = (event.target as HTMLInputElement).value;
  void render();
});

async function loadExamples(): Promise<Task[]> {
  const response = await fetch('./data/tasks.json');
  if (!response.ok) throw new Error(`tasks.json: HTTP ${response.status}`);
  return await response.json() as Task[];
}

tasks = loadTasks() ?? await loadExamples();
await render();

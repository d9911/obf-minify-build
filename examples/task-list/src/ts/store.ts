export interface Task {
  id: number;
  title: string;
  done: boolean;
}

const STORAGE_KEY = 'task-list-example';

/** Saved tasks, or null on the first visit and when the storage is closed or damaged. */
export function loadTasks(): Task[] | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    return Array.isArray(saved) ? saved as Task[] : null;
  } catch {
    return null;
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Without storage the list lives until the page is closed.
  }
}

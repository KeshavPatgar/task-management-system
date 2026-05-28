export const TASK_STATUSES = /** @type {const} */ (['todo', 'in_progress', 'done']);
export const TASK_PRIORITIES = /** @type {const} */ (['Low', 'Medium', 'High']);

export function createId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now() + Math.random());
}

export function normalizeTask(raw) {
  const createdAt = typeof raw?.createdAt === 'number' ? raw.createdAt : Date.now();
  const status = raw?.completed === true ? 'done' : raw?.status || 'todo';
  return {
    id: raw?.id || createId(),
    title: String(raw?.title ?? raw?.text ?? '').trim(),
    description: String(raw?.description ?? '').trim(),
    status,
    priority: TASK_PRIORITIES.includes(raw?.priority) ? raw.priority : 'Medium',
    category: String(raw?.category ?? 'General'),
    dueDate: raw?.dueDate ? String(raw.dueDate) : null,
    order: typeof raw?.order === 'number' ? raw.order : createdAt,
    createdAt,
    updatedAt: typeof raw?.updatedAt === 'number' ? raw.updatedAt : createdAt,
  };
}


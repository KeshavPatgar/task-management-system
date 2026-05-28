import { useMemo, useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { TASK_PRIORITIES } from '../taskModel';

const CATEGORIES = ['General', 'Work', 'Personal'];

export function TaskModal({ open, onClose, initialTask, onSave }) {
  const isEdit = Boolean(initialTask);

  const defaults = useMemo(() => {
    return {
      title: initialTask?.title ?? '',
      description: initialTask?.description ?? '',
      priority: initialTask?.priority ?? 'Medium',
      category: initialTask?.category ?? 'General',
      dueDate: initialTask?.dueDate ? initialTask.dueDate.slice(0, 16) : '',
      status: initialTask?.status ?? 'todo',
    };
  }, [initialTask]);

  const [form, setForm] = useState(() => defaults);
  const [error, setError] = useState(() => '');

  const save = () => {
    const title = form.title.trim();
    if (title.length < 2) {
      setError('Title must be at least 2 characters.');
      return;
    }
    if (title.length > 120) {
      setError('Title must be at most 120 characters.');
      return;
    }
    if (!TASK_PRIORITIES.includes(form.priority)) {
      setError('Invalid priority.');
      return;
    }
    onSave({
      title,
      description: form.description.trim(),
      priority: form.priority,
      category: form.category,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
      status: form.status,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Edit task' : 'Create task'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Title
          </label>
          <Input
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="e.g. Ship the new dashboard"
            autoFocus
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Description (optional)
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Add some context..."
            rows={3}
            className="w-full bg-white/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow shadow-inner resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Priority
          </label>
          <Select
            value={form.priority}
            onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </Select>
        </div>

        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Category
          </label>
          <Select
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Due date (optional)
          </label>
          <Input
            type="datetime-local"
            value={form.dueDate}
            onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
            Status
          </label>
          <Select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}>
            <option value="todo">To do</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </Select>
        </div>
      </div>

      {error ? (
        <div className="mt-4 text-sm font-semibold text-red-600 dark:text-red-300">
          {error}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={save}>{isEdit ? 'Save changes' : 'Create task'}</Button>
      </div>
    </Modal>
  );
}


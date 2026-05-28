import { Filter, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useToast } from '../components/ui/toastContext';
import { useTasks } from '../features/tasks/useTasks';
import { TaskBoard } from '../features/tasks/components/TaskBoard';
import { TaskModal } from '../features/tasks/components/TaskModal';
import { ProgressCard } from '../features/tasks/components/ProgressCard';

export default function DashboardPage() {
  const { toast } = useToast();
  const { tasks, addTask, updateTask, deleteTask, clearAll } = useTasks('tasks');

  const [createOpen, setCreateOpen] = useState(false);
  const [createKey, setCreateKey] = useState(0);
  const [editTask, setEditTask] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState('all');
  const [status, setStatus] = useState('all');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    const set = new Set(tasks.map((t) => t.category).filter(Boolean));
    return ['General', ...Array.from(set)].filter((v, i, a) => a.indexOf(v) === i);
  }, [tasks]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (q) {
        const hay = `${t.title} ${t.description ?? ''} ${t.category ?? ''} ${t.priority ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (priority !== 'all' && t.priority !== priority) return false;
      if (status !== 'all' && t.status !== status) return false;
      if (category !== 'all' && t.category !== category) return false;
      return true;
    });
  }, [tasks, query, priority, status, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
        <div className="flex-1 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/55 dark:bg-slate-900/55 backdrop-blur-xl shadow-lg p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
                  Dashboard
                </h1>
                <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                  A premium, fast task system with drag & drop.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setConfirmClear(true)}
                  disabled={tasks.length === 0}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                  Clear all
                </Button>
                <Button
                  onClick={() => {
                    setCreateKey((k) => k + 1);
                    setCreateOpen(true);
                  }}
                >
                  <Plus className="h-4 w-4" />
                  Create task
                </Button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2 relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  className="pl-9"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tasks..."
                />
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
                  <Filter className="h-3.5 w-3.5" />
                  Status
                </div>
                <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="all">All</option>
                  <option value="todo">To do</option>
                  <option value="in_progress">In progress</option>
                  <option value="done">Done</option>
                </Select>
              </div>

              <div>
                <div className="text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
                  Priority
                </div>
                <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option value="all">All</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </Select>
              </div>

              <div className="md:col-span-2">
                <div className="text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1 ml-1">
                  Category
                </div>
                <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="all">All</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="md:col-span-2 flex items-end">
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => {
                    setQuery('');
                    setPriority('all');
                    setStatus('all');
                    setCategory('all');
                    toast('Filters cleared.', { type: 'success' });
                  }}
                  disabled={!query && priority === 'all' && status === 'all' && category === 'all'}
                >
                  Reset filters
                </Button>
              </div>
            </div>
          </div>

          <ProgressCard tasks={filtered} />
        </div>
      </div>

      <TaskBoard
        tasks={filtered}
        updateTask={updateTask}
        onEdit={(t) => setEditTask(t)}
        onDelete={(t) => setConfirmDelete(t)}
      />

      <TaskModal
        key={`create-${createKey}`}
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={(t) => {
          addTask(t);
          toast('Task created.', { type: 'success' });
        }}
      />

      <TaskModal
        key={editTask?.id ?? 'edit'}
        open={Boolean(editTask)}
        onClose={() => setEditTask(null)}
        initialTask={editTask}
        onSave={(patch) => {
          updateTask(editTask.id, patch);
          toast('Task updated.', { type: 'success' });
        }}
      />

      <ConfirmDialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        title="Clear all tasks?"
        description="This will permanently remove all tasks from local storage."
        confirmText="Yes, clear all"
        onConfirm={() => {
          clearAll();
          toast('All tasks cleared.', { type: 'success' });
        }}
      />

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        title="Delete this task?"
        description="You can’t undo this action."
        confirmText="Delete"
        onConfirm={() => {
          deleteTask(confirmDelete.id);
          toast('Task deleted.', { type: 'success' });
        }}
      />
    </div>
  );
}


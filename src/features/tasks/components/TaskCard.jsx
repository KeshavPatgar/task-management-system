import { motion } from 'framer-motion';
import { formatDistanceToNow, isPast, differenceInSeconds } from 'date-fns';
import { AlertCircle, CalendarClock, Check, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '../../../lib/cn';
import { Button } from '../../../components/ui/Button';

function getPriorityClasses(priority) {
  switch (priority) {
    case 'High':
      return 'bg-red-100 text-red-800 dark:bg-red-900/25 dark:text-red-300 border-red-200/70 dark:border-red-800/50';
    case 'Medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/25 dark:text-yellow-300 border-yellow-200/70 dark:border-yellow-800/50';
    case 'Low':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/25 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/50';
    default:
      return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700';
  }
}

function computeDue(dueDateIso, completed) {
  if (!dueDateIso || completed) return { label: null, isUrgent: false, isOverdue: false };
  const due = new Date(dueDateIso);
  if (isPast(due)) return { label: 'Overdue', isUrgent: false, isOverdue: true };
  const diffSeconds = differenceInSeconds(due, new Date());
  const isUrgent = diffSeconds > 0 && diffSeconds < 3600;
  const hours = Math.floor(diffSeconds / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (hours === 0 && minutes === 0) parts.push(`${seconds}s`);
  return { label: `${parts.join(' ')} left`, isUrgent, isOverdue: false };
}

export function TaskCard({ task, onComplete, onEdit, onDelete, dragAttributes, dragListeners }) {
  const [tick, setTick] = useState(0);
  const MotionDiv = motion.div;

  useEffect(() => {
    if (!task.dueDate || task.status === 'done') return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [task.dueDate, task.status]);

  // tick is used to force a 1s refresh for the due label.
  void tick;
  const due = computeDue(task.dueDate, task.status === 'done');

  return (
    <MotionDiv
      layout
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      className={cn(
        'rounded-2xl border border-white/10 bg-white/60 dark:bg-slate-900/55 backdrop-blur-xl shadow-lg p-4 group',
        task.status === 'done' && 'opacity-70',
        due.isOverdue && task.status !== 'done' && 'border-red-500/60 shadow-[0_0_22px_rgba(239,68,68,0.22)]',
        due.isUrgent && task.status !== 'done' && 'border-orange-400/60',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3
              className={cn(
                'text-base font-extrabold text-slate-900 dark:text-slate-100 truncate',
                task.status === 'done' && 'line-through text-slate-500 dark:text-slate-400',
              )}
              title={task.title}
            >
              {task.title}
            </h3>
            {due.isOverdue && task.status !== 'done' ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-black text-red-600 dark:text-red-300 bg-red-100 dark:bg-red-900/25 px-2 py-0.5 rounded-full border border-red-200/70 dark:border-red-800/40">
                <AlertCircle className="h-3 w-3" />
                Overdue
              </span>
            ) : null}
          </div>
          {task.description ? (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
              {task.description}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-1">
          <button
            className="cursor-grab active:cursor-grabbing select-none rounded-xl p-2 hover:bg-slate-200/70 dark:hover:bg-slate-800/60 transition-colors"
            {...dragAttributes}
            {...dragListeners}
            aria-label="Drag"
            title="Drag"
          >
            <div className="h-4 w-4 grid grid-cols-2 gap-0.5 opacity-60">
              <span className="h-1.5 w-1.5 rounded bg-slate-500" />
              <span className="h-1.5 w-1.5 rounded bg-slate-500" />
              <span className="h-1.5 w-1.5 rounded bg-slate-500" />
              <span className="h-1.5 w-1.5 rounded bg-slate-500" />
            </div>
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
        <span className={cn('px-2 py-1 rounded-lg border', getPriorityClasses(task.priority))}>
          {task.priority}
        </span>
        <span className="px-2 py-1 rounded-lg border border-slate-200/70 dark:border-slate-700/60 bg-slate-100/70 dark:bg-slate-800/60">
          {task.category}
        </span>
        <span className="ml-auto text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
          Created {formatDistanceToNow(task.createdAt, { addSuffix: true })}
        </span>
      </div>

      {task.dueDate && task.status !== 'done' ? (
        <div
          className={cn(
            'mt-3 flex items-center gap-2 text-sm font-bold',
            due.isOverdue
              ? 'text-red-600 dark:text-red-300'
              : due.isUrgent
                ? 'text-orange-600 dark:text-orange-300'
                : 'text-indigo-700 dark:text-indigo-300',
          )}
        >
          <CalendarClock className="h-4 w-4" />
          <span>{due.label}</span>
        </div>
      ) : null}

      <div className="mt-4 flex gap-2">
        {task.status !== 'done' ? (
          <Button className="flex-1" variant="secondary" onClick={onComplete}>
            <Check className="h-4 w-4" />
            Complete
          </Button>
        ) : (
          <Button className="flex-1" variant="secondary" onClick={() => onComplete?.('undo')}>
            Undo
          </Button>
        )}
        <Button size="icon" variant="ghost" onClick={onEdit} aria-label="Edit">
          <Pencil className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" onClick={onDelete} aria-label="Delete">
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    </MotionDiv>
  );
}


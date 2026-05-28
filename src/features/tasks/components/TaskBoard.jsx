import {
  closestCenter,
  DndContext,
  DragOverlay,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';
import { cn } from '../../../lib/cn';
import { TASK_STATUSES } from '../taskModel';
import { TaskCard } from './TaskCard';

const STATUS_META = {
  todo: { label: 'To do', tint: 'from-indigo-500/15 to-indigo-500/0' },
  in_progress: { label: 'In progress', tint: 'from-fuchsia-500/15 to-fuchsia-500/0' },
  done: { label: 'Done', tint: 'from-emerald-500/15 to-emerald-500/0' },
};

function sortByOrder(a, b) {
  return (a.order ?? a.createdAt) - (b.order ?? b.createdAt);
}

function SortableTask({ task, onComplete, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { status: task.status },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className={cn(isDragging && 'opacity-50')}>
      <TaskCard
        task={task}
        onComplete={onComplete}
        onEdit={onEdit}
        onDelete={onDelete}
        dragAttributes={attributes}
        dragListeners={listeners}
      />
    </div>
  );
}

export function TaskBoard({ tasks, updateTask, onEdit, onDelete }) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const [activeId, setActiveId] = useState(null);

  const columns = useMemo(() => {
    const grouped = Object.fromEntries(TASK_STATUSES.map((s) => [s, []]));
    for (const t of tasks) grouped[t.status]?.push(t);
    for (const s of TASK_STATUSES) grouped[s].sort(sortByOrder);
    return grouped;
  }, [tasks]);

  const activeTask = useMemo(
    () => tasks.find((t) => t.id === activeId) ?? null,
    [tasks, activeId],
  );

  const onDragStart = (event) => setActiveId(event.active.id);

  const onDragCancel = () => setActiveId(null);

  const onDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;
    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;

    // Column drop targets use status ids.
    const overId = over.id;
    const isOverColumn = TASK_STATUSES.includes(String(overId));
    const overTask = tasks.find((t) => t.id === overId);

    const fromStatus = activeTask.status;
    const toStatus = isOverColumn ? String(overId) : overTask?.status;
    if (!toStatus) return;

    // Reorder within same column
    if (!isOverColumn && fromStatus === toStatus && overTask) {
      const ids = columns[fromStatus].map((t) => t.id);
      const oldIndex = ids.indexOf(active.id);
      const newIndex = ids.indexOf(overId);
      if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;
      const next = arrayMove(columns[fromStatus], oldIndex, newIndex);
      next.forEach((t, idx) => updateTask(t.id, { order: idx }));
      return;
    }

    // Move to another column (append)
    const toList = columns[toStatus] ?? [];
    updateTask(activeTask.id, { status: toStatus, order: toList.length });
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={onDragStart}
      onDragCancel={onDragCancel}
      onDragEnd={onDragEnd}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {TASK_STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={columns[status]}
            updateTask={updateTask}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="w-[min(92vw,420px)]">
            <TaskCard task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

function Column({ status, tasks, updateTask, onEdit, onDelete }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'rounded-2xl border border-white/10 bg-white/40 dark:bg-slate-900/35 backdrop-blur-xl shadow-lg p-4 min-h-[240px] transition-colors',
        isOver && 'ring-2 ring-indigo-500/50',
      )}
    >
      <div
        className={cn(
          'rounded-2xl border border-white/10 bg-gradient-to-b p-4 mb-4',
          STATUS_META[status].tint,
        )}
      >
        <div className="flex items-center justify-between">
          <div className="text-sm font-black text-slate-900 dark:text-slate-100">
            {STATUS_META[status].label}
          </div>
          <div className="text-xs font-black text-slate-600 dark:text-slate-300">{tasks.length}</div>
        </div>
      </div>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {tasks.map((t) => (
              <SortableTask
                key={t.id}
                task={t}
                onComplete={() => updateTask(t.id, { status: t.status === 'done' ? 'todo' : 'done' })}
                onEdit={() => onEdit(t)}
                onDelete={() => onDelete(t)}
              />
            ))}
          </AnimatePresence>

          {tasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200/80 dark:border-slate-700/70 bg-white/30 dark:bg-slate-900/30 px-4 py-6 text-center">
              <div className="text-sm font-bold text-slate-600 dark:text-slate-300">
                Drop a task here
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Or create one to get started.
              </div>
            </div>
          ) : null}
        </div>
      </SortableContext>
    </div>
  );
}


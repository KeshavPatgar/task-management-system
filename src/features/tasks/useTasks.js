import { useCallback, useEffect, useMemo } from 'react';
import { useLocalStorageState } from '../../hooks/useLocalStorageState';
import { normalizeTask } from './taskModel';

function migrateTasks(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((t) => normalizeTask(t))
    .filter((t) => t.title.length > 0);
}

export function useTasks(storageKey = 'tasks') {
  const [tasks, setTasks] = useLocalStorageState(storageKey, []);

  const normalized = useMemo(() => migrateTasks(tasks), [tasks]);

  // Persist migrations (ids/status/title fields) once
  useEffect(() => {
    const hasMismatch =
      tasks.length !== normalized.length ||
      tasks.some((t, i) => (t?.id ?? null) !== (normalized[i]?.id ?? null) || t?.text);

    if (hasMismatch && tasks.length > 0) setTasks(normalized);
  }, [tasks, normalized, setTasks]);

  const addTask = useCallback(
    (task) => setTasks((prev) => [...migrateTasks(prev), normalizeTask(task)]),
    [setTasks],
  );

  const updateTask = useCallback(
    (id, patch) =>
      setTasks((prev) =>
        migrateTasks(prev).map((t) =>
          t.id === id ? normalizeTask({ ...t, ...patch, updatedAt: Date.now() }) : t,
        ),
      ),
    [setTasks],
  );

  const deleteTask = useCallback(
    (id) => setTasks((prev) => migrateTasks(prev).filter((t) => t.id !== id)),
    [setTasks],
  );

  const clearAll = useCallback(() => setTasks([]), [setTasks]);

  return { tasks: normalized, addTask, updateTask, deleteTask, clearAll };
}


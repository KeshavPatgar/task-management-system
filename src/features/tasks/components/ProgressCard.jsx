import { useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';

export function ProgressCard({ tasks }) {
  const prevRef = useRef(0);

  const { total, done, progress } = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === 'done').length;
    const progress = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, progress };
  }, [tasks]);

  useEffect(() => {
    const prev = prevRef.current;
    if (progress === 100 && prev !== 100 && total > 0) {
      const duration = 2500;
      const end = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 60 };
      const random = (min, max) => Math.random() * (max - min) + min;
      const interval = window.setInterval(() => {
        const left = end - Date.now();
        if (left <= 0) return window.clearInterval(interval);
        const count = 40 * (left / duration);
        confetti({ ...defaults, particleCount: count, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount: count, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
      return () => window.clearInterval(interval);
    }
    prevRef.current = progress;
  }, [progress, total]);

  if (total === 0) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/55 dark:bg-slate-900/55 backdrop-blur-xl shadow-lg p-6">
      <div className="flex justify-between items-end mb-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">Progress</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
            {done} of {total} tasks completed
          </p>
        </div>
        <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{progress}%</span>
      </div>
      <div className="h-4 w-full bg-slate-200/80 dark:bg-slate-700/70 rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700 ease-out relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}


import { cn } from '../../lib/cn';

export function Select({ className, ...props }) {
  return (
    <select
      className={cn(
        'w-full bg-white/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer shadow-inner',
        className,
      )}
      {...props}
    />
  );
}


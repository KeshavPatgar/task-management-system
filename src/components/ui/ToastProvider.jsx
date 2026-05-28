import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { ToastContext } from './toastContext';

function iconFor(type) {
  if (type === 'success') return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
  if (type === 'error') return <AlertTriangle className="h-5 w-5 text-red-500" />;
  return <Info className="h-5 w-5 text-indigo-500" />;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const MotionDiv = motion.div;

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message, { type = 'info', durationMs = 3200 } = {}) => {
      const id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now() + Math.random());

      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => dismiss(id), durationMs);
      return id;
    },
    [dismiss],
  );

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[60] flex w-[min(92vw,380px)] flex-col gap-3">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <MotionDiv
              key={t.id}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
              className={cn(
                'rounded-2xl border border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-xl px-4 py-3 flex items-start gap-3',
              )}
            >
              <div className="mt-0.5">{iconFor(t.type)}</div>
              <div className="flex-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.message}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="p-1.5 rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800/60 transition-colors"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </MotionDiv>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}


import { Link, Outlet } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useTheme } from '../hooks/useTheme';

export default function AuthShell() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-72 w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 blur-3xl" />
      </div>

      <div className="w-full max-w-[420px]">
        <div className="flex items-center justify-between mb-5">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-black shadow-lg shadow-indigo-600/25">
              TM
            </span>
            <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100">TaskMan</div>
          </Link>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-slate-700" />}
          </Button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl shadow-2xl p-6 sm:p-8">
          <Outlet />
        </div>

        <div className="mt-6 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
          Built with React + Vite + Tailwind.
        </div>
      </div>
    </div>
  );
}


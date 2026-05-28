import { NavLink, Outlet } from 'react-router-dom';
import { LayoutGrid, LogOut, Moon, Sun } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/cn';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../features/auth/useAuth';

export function DashboardLayout() {
  const { darkMode, setDarkMode } = useTheme();
  const { user, logout } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const nav = useMemo(
    () => [
      { to: '/', label: 'Dashboard', icon: <LayoutGrid className="h-5 w-5" /> },
    ],
    [],
  );

  return (
    <div className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-72 w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <header className="sticky top-4 z-40 mb-6">
          <div className="rounded-2xl border border-white/10 bg-white/60 dark:bg-slate-900/55 backdrop-blur-xl shadow-lg">
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  className="lg:hidden p-2 rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800/60 transition-colors"
                  onClick={() => setMobileNavOpen((v) => !v)}
                  aria-label="Toggle navigation"
                >
                  <div className="h-4 w-5 grid gap-1">
                    <span className="h-0.5 w-5 bg-slate-900 dark:bg-slate-100 rounded" />
                    <span className="h-0.5 w-5 bg-slate-900 dark:bg-slate-100 rounded" />
                    <span className="h-0.5 w-5 bg-slate-900 dark:bg-slate-100 rounded" />
                  </div>
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-black shadow-lg shadow-indigo-600/25">
                      TMS
                    </span>
                    <div className="min-w-0">
                      <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-tight truncate">
                        Task Management System
                      </div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 truncate">
                        Welcome back{user?.name ? `, ${user.name}` : ''}.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setDarkMode(!darkMode)}
                  aria-label="Toggle theme"
                  title="Toggle theme"
                >
                  {darkMode ? (
                    <Sun className="h-5 w-5 text-yellow-400" />
                  ) : (
                    <Moon className="h-5 w-5 text-slate-700" />
                  )}
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={logout}
                  aria-label="Logout"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          <aside
            className={cn(
              'lg:sticky lg:top-24 lg:h-[calc(100vh-7.5rem)] rounded-2xl border border-white/10 bg-white/55 dark:bg-slate-900/55 backdrop-blur-xl shadow-lg p-4',
              mobileNavOpen ? 'block' : 'hidden lg:block',
            )}
          >
            <nav className="space-y-2">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold transition-colors',
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                        : 'hover:bg-slate-200/70 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200',
                    )
                  }
                  onClick={() => setMobileNavOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 p-4">
              <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                Tip
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Drag tasks between columns and keep your day moving.
              </div>
            </div>
          </aside>

          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}


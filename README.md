# Task Management System (React + Vite)

A modern, premium-feeling Task Management System with a clean SaaS dashboard UI.

## Features

- **Auth (local demo)**: Register/Login + protected routes (stored in `localStorage`)
- **Task CRUD**: Create/Edit/Delete tasks with validation
- **Kanban board**: Drag & drop between columns + reorder in a column
- **Search + filters**: Query, status, priority, category
- **Progress tracking**: Progress card + celebration confetti when you reach 100%
- **Dark mode**: Persisted theme (class-based)
- **Toasts + confirmation dialogs**: User feedback + safe destructive actions

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Architecture (high level)

- `src/pages/`: route-level pages (Dashboard, Login, Register)
- `src/layouts/`: app shell (sidebar/topbar layout)
- `src/features/`: feature modules (`auth`, `tasks`)
- `src/components/ui/`: reusable UI primitives (Button, Modal, Toast, etc.)
- `src/lib/`: small utilities (className merge, storage helpers)

# SpringReact Frontend

React 18 + Vite + TypeScript + Tailwind CSS, wired up to the SpringReact backend with JWT authentication.

## Run locally

```bash
npm install
npm run dev
```

App available at `http://localhost:5173`. API calls to `/api/*` are proxied to `http://localhost:8080` (see `vite.config.ts`), so make sure the backend is running too.

## Project layout

```
src/
├── components/   Reusable UI components (Navbar, ProtectedRoute, TaskItem)
├── pages/        Route-level pages (Home, Login, Register, Tasks)
├── hooks/        Custom hooks (useTasks)
├── services/     API layer (axios instance + endpoint wrappers)
├── context/      Global state (AuthContext)
└── types/        Shared TypeScript types
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`. The included `Dockerfile` builds this and serves it via nginx, proxying `/api` to the backend container.

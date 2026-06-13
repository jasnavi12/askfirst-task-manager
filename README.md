# TaskFlow — Mini Task Manager

Built for the AskFirst React Engineer interview task.

**Stack:** Next.js 14 · Zustand (with persist middleware) · Tailwind CSS · TypeScript

---

## Features

- ✅ Add tasks with title (required) + priority (Low / Medium / High)
- ✅ List all tasks — title, priority, status
- ✅ Toggle task done / pending
- ✅ Filter by All / Pending / Done with live counts
- ✅ Delete tasks
- ✅ Progress bar across all tasks
- ✅ Persists to localStorage via Zustand persist middleware
- ✅ Survives page refresh

---

## Local Setup

```bash
# 1. Clone / copy this folder, then:
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

---

## Deploy to Vercel

```bash
# Install Vercel CLI (once)
npm i -g vercel

# From project root:
vercel

# Follow prompts — it auto-detects Next.js
# You'll get a live URL like: https://taskflow-xyz.vercel.app
```

Or deploy via Vercel Dashboard:
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo → Deploy (zero config needed)

---

## Project Structure

```
taskflow/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout + fonts + metadata
│   │   ├── page.tsx         # Main page
│   │   └── globals.css      # Tailwind + custom scrollbar
│   ├── components/
│   │   ├── AddTask.tsx      # Form: title input + priority selector
│   │   ├── FilterBar.tsx    # All / Pending / Done filter
│   │   ├── TaskItem.tsx     # Single task card
│   │   ├── TaskList.tsx     # Filtered list renderer
│   │   └── StatsBar.tsx     # Progress bar
│   ├── store/
│   │   └── taskStore.ts     # Zustand store + localStorage persist
│   └── types/
│       └── index.ts         # Task, Priority, Filter types
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

---

## State Management

Zustand store (`src/store/taskStore.ts`):

| State | Type | Description |
|---|---|---|
| `tasks` | `Task[]` | All tasks |
| `activeFilter` | `Filter` | Current filter selection |

| Action | Description |
|---|---|
| `addTask(title, priority)` | Creates a new pending task |
| `toggleDone(id)` | Toggles done ↔ pending |
| `setFilter(filter)` | Updates active filter |
| `deleteTask(id)` | Removes task |

Persistence via `zustand/middleware` → `persist` → key: `taskflow-storage` in localStorage.

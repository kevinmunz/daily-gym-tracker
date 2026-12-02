# Daily Gym Tracker — Project Plan

## 1. Goal

A minimal web app to track which days I went to the gym. It shows every month of a selected year as a calendar grid. Clicking a day marks it as a gym day; clicking a marked day unmarks it. Marks are persisted in a SQLite database through an Express API.

## 2. Scope

### In scope
- Year view: all 12 months of the selected year, each as a calendar grid.
- Year navigation (previous / next year).
- Click a day to toggle it marked / unmarked.
- Persistence in SQLite via a REST API.
- Visual highlight for today and for marked days.
- Responsive layout (usable on phone and desktop).

### Out of scope (intentionally)
- Users, authentication, or multiple profiles.
- Notes, workout descriptions, exercise types, or durations.
- Stats, streaks, charts, or exports.
- Deployment to a cloud host (optional stretch goal only).

## 3. Tech Stack

| Layer      | Tool                         | Why                                                        |
|------------|------------------------------|------------------------------------------------------------|
| Frontend   | React + Vite                 | Fast dev server, modern standard React setup               |
| Styling    | Tailwind CSS (Vite plugin)   | Utility classes, no separate CSS files to maintain         |
| Backend    | Node.js + Express            | Simple, widely known REST server                           |
| Database   | SQLite via `better-sqlite3`  | Zero-config file database, synchronous and simple API      |
| Tooling    | ESLint + Prettier            | Consistent, clean code (recruiters notice this)            |
| Testing    | Vitest (+ Supertest for API) | Light test coverage for date logic and endpoints           |

> Alternative for the database: Node's built-in `node:sqlite` module (no dependency). Pick one and note the reason in the README.

## 4. Repository Structure

```
DailyGymTracker/
├── client/                 # React + Vite + Tailwind app
│   ├── src/
│   │   ├── components/     # YearView, MonthCalendar, DayCell, YearSelector
│   │   ├── api/            # Functions that call the backend
│   │   ├── utils/          # Date helpers (days in month, first weekday, formatting)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js      # Includes dev proxy: /api -> Express server
├── server/                 # Express + SQLite API
│   ├── src/
│   │   ├── db.js           # Opens DB, creates table if missing
│   │   ├── routes/         # days routes
│   │   └── index.js        # App setup, middleware, listen
│   └── data/               # SQLite file lives here (git-ignored)
├── .gitignore
├── PLAN.md
└── README.md
```

## 5. Data Model

One table is enough.

**Table: `marked_days`**

| Column       | Type | Constraints  | Notes                                   |
|--------------|------|--------------|-----------------------------------------|
| `date`       | TEXT | PRIMARY KEY  | Format `YYYY-MM-DD` (ISO 8601)          |
| `created_at` | TEXT | DEFAULT now  | Optional, useful for debugging          |

Design notes:
- A row exists = the day is marked. No row = unmarked. No boolean column needed.
- `YYYY-MM-DD` text sorts correctly and makes year filtering easy (prefix / range match).
- PRIMARY KEY prevents duplicates for free.

## 6. API Design

Base path: `/api`

| Method | Endpoint              | Purpose                          | Success response                 |
|--------|-----------------------|----------------------------------|----------------------------------|
| GET    | `/api/days?year=2026` | List marked dates for a year     | `200` + array of date strings    |
| PUT    | `/api/days/:date`     | Mark a day (idempotent)          | `204` (or `201`)                 |
| DELETE | `/api/days/:date`     | Unmark a day (idempotent)        | `204`                            |
| GET    | `/api/health`         | Simple health check              | `200`                            |

Rules:
- Validate `:date` (must be a real `YYYY-MM-DD` date) and `year` (4-digit number). Return `400` on invalid input.
- PUT and DELETE are idempotent: marking an already-marked day or unmarking an unmarked day is not an error.
- Use JSON for responses and a consistent error shape (e.g. an object with an `error` message).
- Use parameterized queries only (never build SQL with string concatenation).

## 7. Frontend Design

### Component tree
```
App                 -> holds selected year + Set of marked dates, fetches data
├── YearSelector    -> "< 2026 >" buttons
└── YearView        -> grid of 12 months
    └── MonthCalendar  -> month name, weekday headers, day grid with leading blanks
        └── DayCell    -> one clickable day
```

### State & data flow
- `App` owns the state: `year` and `markedDates` (a `Set` of `YYYY-MM-DD` strings for O(1) lookup).
- On year change: fetch `GET /api/days?year=...`.
- On day click: **optimistic update** — toggle in state immediately, call PUT/DELETE, and revert + show an error if the request fails.
- Show loading and error states (not just the happy path).

### Date handling (common pitfall)
- Build date strings from local year/month/day values. Avoid `toISOString()` for this — it converts to UTC and can shift the day.
- Days in a month and the weekday of the 1st can be computed with the built-in `Date` object; keep this logic in `utils/` so it is testable.
- Decide whether weeks start on Monday or Sunday and keep it consistent.

### UI / Accessibility
- Days are `<button>` elements (keyboard accessible), with `aria-pressed` reflecting marked state and an `aria-label` with the full date.
- Clear contrast between marked / unmarked / today.
- Responsive grid: 1 month per row on mobile, 3–4 per row on desktop.

## 8. Development Steps

- [ ] **0. Setup** — Git repo, `.gitignore`, folder structure, README skeleton.
- [ ] **1. Server skeleton** — Express app with `/api/health`, JSON middleware, port from env with fallback.
- [ ] **2. Database** — Connect to SQLite, create `marked_days` table on startup.
- [ ] **3. API endpoints** — GET / PUT / DELETE with validation; test manually (curl / Thunder Client / Postman).
- [ ] **4. Client skeleton** — Vite + React app running, Tailwind working.
- [ ] **5. Dev proxy** — Vite proxies `/api` to Express; confirm the health check from the browser.
- [ ] **6. Date utils** — Helpers for days-in-month, first weekday, date formatting.
- [ ] **7. Static calendar** — YearView / MonthCalendar / DayCell render correctly with no data.
- [ ] **8. Wire up data** — Fetch marked days, toggle on click with optimistic updates.
- [ ] **9. Polish** — Year navigation, today highlight, loading / error states, responsive layout, accessibility.
- [ ] **10. Quality** — ESLint + Prettier, a few tests (date utils + API endpoints).
- [ ] **11. Portfolio finish** — README with screenshot/GIF, setup instructions, tech decisions, root scripts to run both apps.

## 9. Portfolio Best Practices

- **Commits:** small and descriptive, ideally Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- **README:** what it is, screenshot/GIF, tech stack, how to run locally, API table, key design decisions, possible future improvements.
- **Never commit:** `node_modules/`, the `.db` file, `.env` files.
- **Scripts:** one command to start both client and server in dev (e.g. a root script using a tool like `concurrently`).
- **Code quality:** no leftover `console.log`s, consistent formatting, meaningful names.

## 10. Definition of Done

- [ ] All 12 months of any year render correctly (including leap years — check Feb 2028).
- [ ] Clicking toggles a day and the state survives a page refresh and a server restart.
- [ ] Invalid API input returns `400`, not a crash.
- [ ] Works on mobile width and with keyboard only.
- [ ] README is complete and the project runs from a fresh clone following it.

## 11. Stretch Goals (only if wanted later)

- Deploy (e.g. a Node host with a persistent disk for the SQLite file).
- Dark mode.
- Monthly / yearly count of gym days.

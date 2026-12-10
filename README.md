# Daily Gym Tracker

A minimal full-stack app to track gym days. View every month of a year and click a day to mark or unmark it.

![Daily Gym Tracker screenshot](docs/screenshots/daily-gym-tracker-app.png)

## Features

- Full-year calendar view, with navigation between years
- One click to mark a day, another click to unmark it
- Instant UI feedback with optimistic updates (reverted if the server request fails)
- Data persisted in SQLite through a small REST API
- Responsive layout and keyboard- and screen-reader-friendly day buttons

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4
- **Backend:** Node.js, Express 5
- **Database:** SQLite (better-sqlite3)
- **Testing:** Vitest, Supertest
- **Tooling:** ESLint, Prettier

## Getting Started

**Requirements:** Node.js 20 or newer.

```bash
git clone https://github.com/kevinmunz/daily-gym-tracker.git
cd daily-gym-tracker
npm run setup
npm run dev
```

Open http://localhost:5173. The API runs on http://localhost:3000. The SQLite database is created automatically in `server/data/`.

### Scripts (from the root)

| Command                | Description                                   |
| ---------------------- | --------------------------------------------- |
| `npm run setup`        | Install dependencies for root, server, client |
| `npm run dev`          | Start the server and client together          |
| `npm test`             | Run server and client tests                   |
| `npm run format`       | Format all files with Prettier                |
| `npm run format:check` | Check formatting without changing files       |

## API

| Method | Endpoint              | Description                 | Success |
| ------ | --------------------- | --------------------------- | ------- |
| GET    | `/api/days?year=YYYY` | List marked days for a year | `200`   |
| PUT    | `/api/days/:date`     | Mark a day (`YYYY-MM-DD`)   | `204`   |
| DELETE | `/api/days/:date`     | Unmark a day (`YYYY-MM-DD`) | `204`   |
| GET    | `/api/health`         | Health check                | `200`   |

Invalid years or dates return `400` with a JSON error message.

## Project Structure

```
daily-gym-tracker/
├── client/        # React + Vite + Tailwind app
│   └── src/
│       ├── api/         # fetch wrappers for the API
│       ├── components/  # YearSelector, YearView, MonthCalendar, DayCell
│       └── utils/       # date helpers (+ tests)
└── server/        # Express + SQLite API
    └── src/
        ├── routes/      # /api/days endpoints (+ tests)
        ├── app.js       # Express app setup
        ├── db.js        # SQLite connection and schema
        └── index.js     # server entry point
```

## Design Decisions

- **A row means "marked".** The database has a single table with the date as primary key. Unmarking deletes the row, so no boolean column is needed and duplicates are impossible.
- **Dates stored as `YYYY-MM-DD` text.** This format sorts correctly as text, so filtering a year is a simple range query on the primary key.
- **Idempotent `PUT` and `DELETE`.** Marking an already-marked day, or unmarking an unmarked one, is not an error. This keeps the client simple and makes retries safe.
- **Optimistic updates.** The UI changes immediately on click, and rolls back with an error message if the request fails.
- **Local dates, not UTC.** Date keys are built from local year, month and day values instead of `toISOString()`, which converts to UTC and can shift the date by one day.
- **`app.js` is separate from `index.js`.** This lets the API be tested with Supertest without opening a network port. Tests use an in-memory SQLite database.

## Possible Improvements

- Deploy with a persistent disk for the SQLite file
- Monthly and yearly gym-day counts
- Dark mode

## License

[MIT](LICENSE)

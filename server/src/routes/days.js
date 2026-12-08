import { Router } from 'express';
import db from '../db.js';

const router = Router();

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));

  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

const selectByYear = db
  .prepare('SELECT date FROM marked_days WHERE date BETWEEN ? AND ? ORDER BY date')
  .pluck();

const insertDay = db.prepare('INSERT OR IGNORE INTO marked_days (date) VALUES (?)');

const deleteDay = db.prepare('DELETE FROM marked_days WHERE date = ?');

// GET /api/days?year=2026
router.get('/', (req, res) => {
  const { year } = req.query;

  if (!/^\d{4}$/.test(year ?? '')) {
    return res.status(400).json({ error: 'Invalid year. Use YYYY.' });
  }

  const dates = selectByYear.all(`${year}-01-01`, `${year}-12-31`);
  res.json(dates);
});

// PUT /api/days/2026-12-08
router.put('/:date', (req, res) => {
  const { date } = req.params;

  if (!isValidDate(date)) {
    return res.status(400).json({ error: 'Invalid date. Use YYYY-MM-DD.' });
  }

  insertDay.run(date);
  res.status(204).end();
});

// DELETE /api/days/2026-12-08
router.delete('/:date', (req, res) => {
  const { date } = req.params;

  if (!isValidDate(date)) {
    return res.status(400).json({ error: 'Invalid date. Use YYYY-MM-DD.' });
  }

  deleteDay.run(date);
  res.status(204).end();
});

export default router;
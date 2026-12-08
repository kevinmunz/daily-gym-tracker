import { Router } from 'express';
import db from '../db.js';

const router = Router();

const selectByYear = db
  .prepare('SELECT date FROM marked_days WHERE date BETWEEN ? AND ? ORDER BY date')
  .pluck();

// GET /api/days?year=2026
router.get('/', (req, res) => {
  const { year } = req.query;

  if (!/^\d{4}$/.test(year ?? '')) {
    return res.status(400).json({ error: 'Invalid year. Use YYYY.' });
  }

  const dates = selectByYear.all(`${year}-01-01`, `${year}-12-31`);
  res.json(dates);
});

export default router;
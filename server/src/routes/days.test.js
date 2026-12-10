import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import app from '../app.js';
import db from '../db.js';

beforeEach(() => {
  db.exec('DELETE FROM marked_days');
});

describe('GET /api/days', () => {
  it('returns an empty array when no days are marked', async () => {
    const res = await request(app).get('/api/days?year=2026');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns only the days of the requested year', async () => {
    await request(app).put('/api/days/2026-03-10');
    await request(app).put('/api/days/2027-03-10');

    const res = await request(app).get('/api/days?year=2026');

    expect(res.body).toEqual(['2026-03-10']);
  });

  it('returns 400 for an invalid year', async () => {
    const res = await request(app).get('/api/days?year=abc');

    expect(res.status).toBe(400);
  });
});

describe('PUT /api/days/:date', () => {
  it('marks a day', async () => {
    const res = await request(app).put('/api/days/2026-12-09');
    const list = await request(app).get('/api/days?year=2026');

    expect(res.status).toBe(204);
    expect(list.body).toEqual(['2026-12-09']);
  });

  it('is idempotent', async () => {
    await request(app).put('/api/days/2026-12-09');
    const res = await request(app).put('/api/days/2026-12-09');
    const list = await request(app).get('/api/days?year=2026');

    expect(res.status).toBe(204);
    expect(list.body).toHaveLength(1);
  });

  it('returns 400 for an impossible date', async () => {
    const res = await request(app).put('/api/days/2026-02-31');

    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/days/:date', () => {
  it('unmarks a day', async () => {
    await request(app).put('/api/days/2026-12-09');
    const res = await request(app).delete('/api/days/2026-12-09');
    const list = await request(app).get('/api/days?year=2026');

    expect(res.status).toBe(204);
    expect(list.body).toEqual([]);
  });

  it('returns 204 for a day that is not marked', async () => {
    const res = await request(app).delete('/api/days/2026-12-09');

    expect(res.status).toBe(204);
  });

  it('returns 400 for an invalid date', async () => {
    const res = await request(app).delete('/api/days/hello');

    expect(res.status).toBe(400);
  });
});

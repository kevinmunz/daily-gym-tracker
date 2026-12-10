import { describe, expect, it } from 'vitest';
import { getDaysInMonth, getFirstWeekday, toDateKey } from './dates.js';

describe('getDaysInMonth', () => {
  it('returns 31 for January', () => {
    expect(getDaysInMonth(2026, 0)).toBe(31);
  });

  it('returns 30 for April', () => {
    expect(getDaysInMonth(2026, 3)).toBe(30);
  });

  it('returns 28 for February in a common year', () => {
    expect(getDaysInMonth(2026, 1)).toBe(28);
  });

  it('returns 29 for February in a leap year', () => {
    expect(getDaysInMonth(2028, 1)).toBe(29);
  });
});

describe('getFirstWeekday', () => {
  it('returns 0 when the month starts on Monday', () => {
    expect(getFirstWeekday(2026, 5)).toBe(0); // June 1, 2026
  });

  it('returns 6 when the month starts on Sunday', () => {
    expect(getFirstWeekday(2026, 1)).toBe(6); // Feb 1, 2026
  });
});

describe('toDateKey', () => {
  it('zero-pads month and day', () => {
    expect(toDateKey(2026, 0, 5)).toBe('2026-01-05');
  });

  it('keeps two-digit values as they are', () => {
    expect(toDateKey(2026, 11, 25)).toBe('2026-12-25');
  });
});

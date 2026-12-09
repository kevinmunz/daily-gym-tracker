export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// monthIndex is 0-based (0 = January), like JavaScript's Date
export function getDaysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

// 0 = Monday ... 6 = Sunday
export function getFirstWeekday(year, monthIndex) {
  const sundayFirst = new Date(year, monthIndex, 1).getDay();
  return (sundayFirst + 6) % 7;
}

// Builds 'YYYY-MM-DD' from local values (never use toISOString for this)
export function toDateKey(year, monthIndex, day) {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

export function getTodayKey() {
  const now = new Date();
  return toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
}

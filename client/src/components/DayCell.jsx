function DayCell({ day, dateKey, label, isMarked, isToday, onToggle }) {
  const base = 'aspect-square rounded-md text-sm font-medium transition-colors';
  const state = isMarked
    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
    : 'bg-white text-slate-700 hover:bg-slate-200';
  const today = isToday ? 'ring-2 ring-emerald-600 ring-offset-1' : '';

  return (
    <button
      type="button"
      onClick={() => onToggle(dateKey)}
      aria-pressed={isMarked}
      aria-label={label}
      className={`${base} ${state} ${today}`}
    >
      {day}
    </button>
  );
}

export default DayCell;

function YearSelector({ year, onChange }) {
  const buttonClass =
    'rounded-md px-3 py-1 text-xl text-slate-600 transition-colors hover:bg-slate-200';

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(year - 1)}
        aria-label="Previous year"
        className={buttonClass}
      >
        ‹
      </button>

      <span
        aria-live="polite"
        className="w-16 text-center text-xl font-semibold tabular-nums text-slate-800"
      >
        {year}
      </span>

      <button
        type="button"
        onClick={() => onChange(year + 1)}
        aria-label="Next year"
        className={buttonClass}
      >
        ›
      </button>
    </div>
  );
}

export default YearSelector;

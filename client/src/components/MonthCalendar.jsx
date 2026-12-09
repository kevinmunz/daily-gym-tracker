import DayCell from './DayCell.jsx';
import {
  MONTH_NAMES,
  WEEKDAY_LABELS,
  getDaysInMonth,
  getFirstWeekday,
  toDateKey,
} from '../utils/dates.js';

function MonthCalendar({ year, monthIndex, markedDates, todayKey, onToggle }) {
  const monthName = MONTH_NAMES[monthIndex];
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const leadingBlanks = getFirstWeekday(year, monthIndex);

  return (
    <section className="rounded-xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-3 text-lg font-semibold text-slate-800">{monthName}</h2>

      <div className="grid grid-cols-7 gap-1">
        {WEEKDAY_LABELS.map((weekday) => (
          <div key={weekday} className="text-center text-xs font-medium text-slate-500">
            {weekday}
          </div>
        ))}

        {Array.from({ length: leadingBlanks }, (_, i) => (
          <div key={`blank-${i}`} aria-hidden="true" />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateKey = toDateKey(year, monthIndex, day);

          return (
            <DayCell
              key={dateKey}
              day={day}
              dateKey={dateKey}
              label={`${monthName} ${day}, ${year}`}
              isMarked={markedDates.has(dateKey)}
              isToday={dateKey === todayKey}
              onToggle={onToggle}
            />
          );
        })}
      </div>
    </section>
  );
}

export default MonthCalendar;

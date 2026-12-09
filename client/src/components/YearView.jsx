import MonthCalendar from './MonthCalendar.jsx';

function YearView({ year, markedDates, todayKey, onToggle }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }, (_, monthIndex) => (
        <MonthCalendar
          key={monthIndex}
          year={year}
          monthIndex={monthIndex}
          markedDates={markedDates}
          todayKey={todayKey}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default YearView;

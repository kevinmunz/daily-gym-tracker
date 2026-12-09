import YearView from './components/YearView.jsx'
import { getTodayKey } from './utils/dates.js'

function App() {
  const year = new Date().getFullYear()
  const todayKey = getTodayKey()

  // Temporary fake data, replaced with real API data in Step 8
  const markedDates = new Set([`${year}-01-05`, `${year}-01-07`, `${year}-02-14`])
  const handleToggle = (dateKey) => console.log('clicked', dateKey)

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-slate-800">Daily Gym Tracker</h1>

        <YearView
          year={year}
          markedDates={markedDates}
          todayKey={todayKey}
          onToggle={handleToggle}
        />
      </div>
    </main>
  )
}

export default App
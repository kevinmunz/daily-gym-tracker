import { useEffect, useState } from 'react'
import YearView from './components/YearView.jsx'
import { fetchMarkedDays, markDay, unmarkDay } from './api/days.js'
import { getTodayKey } from './utils/dates.js'

// Returns a NEW Set with dateKey added or removed (never mutate state)
function withDate(set, dateKey, shouldBeMarked) {
    const next = new Set(set)
    if (shouldBeMarked) next.add(dateKey)
    else next.delete(dateKey)
    return next
}

function App() {
    const [year] = useState(() => new Date().getFullYear())
    const [markedDates, setMarkedDates] = useState(() => new Set())
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    const todayKey = getTodayKey()

    useEffect(() => {
        let ignore = false

        fetchMarkedDays(year)
            .then((dates) => {
                if (!ignore) {
                    setMarkedDates(new Set(dates))
                    setError(null)
                }
            })
            .catch(() => {
                if (!ignore) setError('Could not load your gym days.')
            })
            .finally(() => {
                if (!ignore) setIsLoading(false)
            })

        return () => {
            ignore = true
        }
    }, [year])

    const handleToggle = async (dateKey) => {
        const wasMarked = markedDates.has(dateKey)

        // Optimistic: update the UI immediately
        setMarkedDates((prev) => withDate(prev, dateKey, !wasMarked))
        setError(null)

        try {
            if (wasMarked) await unmarkDay(dateKey)
            else await markDay(dateKey)
        } catch {
            // Revert to the previous state and tell the user
            setMarkedDates((prev) => withDate(prev, dateKey, wasMarked))
            setError('Could not save your change. Please try again.')
        }
    }

    return (
        <main className="min-h-screen bg-slate-100 px-4 py-8">
            <div className="mx-auto max-w-7xl">
                <h1 className="mb-8 text-3xl font-bold text-slate-800">Daily Gym Tracker</h1>

                {error && (
                    <p role="alert" className="mb-6 rounded-md bg-red-100 p-3 text-red-700">
                        {error}
                    </p>
                )}

                {isLoading ? (
                    <p className="text-slate-500">Loading…</p>
                ) : (
                    <YearView
                        year={year}
                        markedDates={markedDates}
                        todayKey={todayKey}
                        onToggle={handleToggle}
                    />
                )}
            </div>
        </main>
    )
}

export default App
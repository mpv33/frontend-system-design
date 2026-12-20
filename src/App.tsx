import { useMemo, useState } from 'react'
import { problems } from '@problems/index'
import { Button } from '@shared/components'
import { useDebounce } from '@shared/hooks'
import type { Difficulty } from '@shared/types'
import { cn } from '@shared/utilities'

const difficultyClasses: Record<Difficulty, string> = {
  beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  intermediate: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  advanced: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

const filters: Array<Difficulty | 'all'> = ['all', 'beginner', 'intermediate', 'advanced']

function App() {
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const debouncedQuery = useDebounce(query, 200)

  const visible = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return problems.filter(
      (p) =>
        (difficulty === 'all' || p.difficulty === difficulty) &&
        (!q || p.title.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q))),
    )
  }, [debouncedQuery, difficulty])

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">Frontend System Design</h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">
          20 problems from UI components to platforms, each with a RADIO write-up and Storybook prototypes.
        </p>
      </header>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="w-full sm:max-w-sm">
          <span className="sr-only">Search problems</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or tag…"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </label>
        <div role="group" aria-label="Filter by difficulty" className="flex gap-2">
          {filters.map((f) => (
            <Button
              key={f}
              size="sm"
              variant={difficulty === f ? 'primary' : 'secondary'}
              aria-pressed={difficulty === f}
              onClick={() => setDifficulty(f)}
              className="capitalize"
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li
            key={p.slug}
            className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-sm text-slate-400">{String(p.id).padStart(2, '0')}</span>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-medium capitalize ring-1 ring-inset',
                  difficultyClasses[p.difficulty],
                )}
              >
                {p.difficulty}
              </span>
            </div>
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="mt-1 flex-1 text-sm text-slate-600">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>

      {visible.length === 0 && <p className="text-center text-slate-500">No problems match your filters.</p>}
    </main>
  )
}

export default App

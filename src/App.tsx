import { lazy, Suspense, useEffect, useMemo, useState, type ComponentType } from 'react'
import { problems, tiers } from '@problems/index'
import { Button, Footer, Navbar } from '@shared/components'
import { useDebounce } from '@shared/hooks'
import type { Difficulty } from '@shared/types'
import { cn, difficultyLabels } from '@shared/utilities'

const problemModules = import.meta.glob<{ default: ComponentType }>('../problems/*/src/App.tsx')

const problemComponents: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(problemModules).map(([path, loader]) => {
    const slug = path.split('/')[2]
    return [slug, lazy(loader)]
  }),
)

function getSlugFromPath(): string | null {
  const segment = window.location.pathname.replace(/^\/+|\/+$/g, '')
  return problems.some((p) => p.slug === segment) ? segment : null
}

const difficultyClasses: Record<Difficulty, string> = {
  medium: 'bg-white text-neutral-700 ring-neutral-300',
  hard: 'bg-neutral-100 text-neutral-800 ring-neutral-300',
  'very-hard': 'bg-neutral-900 text-white ring-neutral-900',
}

const filters: Array<Difficulty | 'all'> = ['all', 'medium', 'hard', 'very-hard']

function filterLabel(filter: Difficulty | 'all') {
  return filter === 'all' ? 'All' : difficultyLabels[filter]
}

function App() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(getSlugFromPath)
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const debouncedQuery = useDebounce(query, 200)

  useEffect(() => {
    const onPopState = () => setSelectedSlug(getSlugFromPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openProblem = (slug: string) => {
    window.history.pushState(null, '', `/${slug}`)
    setSelectedSlug(slug)
  }

  const closeProblem = () => {
    window.history.pushState(null, '', '/')
    setSelectedSlug(null)
  }

  const selectedProblem = useMemo(
    () => (selectedSlug ? problems.find((p) => p.slug === selectedSlug) ?? null : null),
    [selectedSlug],
  )

  const visible = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return problems.filter(
      (p) =>
        (difficulty === 'all' || p.difficulty === difficulty) &&
        (!q || [p.title, ...p.tags, ...p.concepts].some((text) => text.toLowerCase().includes(q))),
    )
  }, [debouncedQuery, difficulty])

  if (selectedProblem) {
    const ProblemApp = problemComponents[selectedProblem.slug]
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar
          currentProblem={{ id: selectedProblem.id, title: selectedProblem.title }}
          onHome={closeProblem}
          wide
        />
        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {ProblemApp ? (
            <Suspense fallback={<p className="text-center text-sm text-neutral-500">Loading problem…</p>}>
              <ProblemApp />
            </Suspense>
          ) : (
            <p className="text-center text-neutral-500">Problem app not found.</p>
          )}
        </main>
        <Footer wide />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onHome={closeProblem} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          InterviewPro.info · A2Z Frontend
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Frontend System Design</h1>
        <p className="mt-3 max-w-2xl text-base text-neutral-600 sm:text-lg">
          A complete roadmap of 20 frontend system design questions for Senior, Lead, and Staff interviews at top
          product companies.
        </p>
      </header>

      <div className="mb-8 flex flex-col gap-3 sm:mb-10 md:flex-row md:items-center md:justify-between md:gap-4">
        <label className="w-full md:max-w-sm">
          <span className="sr-only">Search problems</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, tag or concept…"
            className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/15"
          />
        </label>
        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <Button
              key={f}
              size="sm"
              variant={difficulty === f ? 'primary' : 'secondary'}
              aria-pressed={difficulty === f}
              onClick={() => setDifficulty(f)}
            >
              {filterLabel(f)}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {tiers.map((tier) => {
          const tierProblems = visible.filter((p) => p.tier === tier.id)
          if (tierProblems.length === 0) return null
          return (
            <section key={tier.id} aria-labelledby={`tier-${tier.id}`}>
              <div className="mb-4 border-b border-neutral-200 pb-2">
                <h2 id={`tier-${tier.id}`} className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
                  Level {tier.id} — {tier.title}
                </h2>
                <p className="mt-0.5 text-sm text-neutral-500">{tier.audience}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tierProblems.map((p) => (
                  <li
                    key={p.slug}
                    className="flex min-w-0 flex-col rounded-lg border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-400 sm:p-5"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm text-neutral-400">{String(p.id).padStart(2, '0')}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-neutral-500">{p.level}</span>
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
                            difficultyClasses[p.difficulty],
                          )}
                        >
                          {difficultyLabels[p.difficulty]}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">{p.title}</h3>
                    <p className="mt-1 line-clamp-3 flex-1 text-sm text-neutral-600">{p.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.concepts.map((concept) => (
                        <span key={concept} className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs text-neutral-600">
                          {concept}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                      <Button size="sm" variant="primary" onClick={() => openProblem(p.slug)}>
                        Open problem →
                      </Button>
                      <span className="text-xs text-neutral-500">{p.duration}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      {visible.length === 0 && <p className="text-center text-neutral-500">No problems match your filters.</p>}
      </main>
      <Footer />
    </div>
  )
}

export default App

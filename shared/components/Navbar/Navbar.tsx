import { cn } from '../../utilities'
import { Button } from '../Button'

export interface NavbarProps {
  currentProblem?: { id: number; title: string } | null
  onHome?: () => void
  wide?: boolean
}

export function Navbar({ currentProblem, onHome, wide = false }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div
        className={cn(
          'mx-auto flex h-14 items-center justify-between gap-4 px-4 sm:px-6',
          wide ? 'max-w-[1600px]' : 'max-w-6xl',
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onHome}
            className="flex shrink-0 cursor-pointer items-center gap-2 text-left text-sm font-semibold tracking-tight text-neutral-900 hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>Frontend System Design</span>
          </button>

          {currentProblem ? (
            <>
              <span aria-hidden="true" className="text-neutral-300">
                /
              </span>
              <span className="truncate text-sm text-neutral-600">
                <span className="mr-1.5 font-mono text-xs text-neutral-400">
                  {String(currentProblem.id).padStart(2, '0')}
                </span>
                {currentProblem.title}
              </span>
            </>
          ) : (
            <span className="hidden rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[11px] font-medium text-neutral-500 sm:inline-block">
              A2Z Frontend
            </span>
          )}
        </div>

        <nav aria-label="Primary" className="flex shrink-0 items-center gap-2 sm:gap-3">
          {currentProblem && onHome && (
            <Button variant="ghost" size="sm" onClick={onHome}>
              ← All problems
            </Button>
          )}
          <a
            href="https://interviewpro.info"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-900 sm:text-sm"
          >
            InterviewPro.info ↗
          </a>
        </nav>
      </div>
    </header>
  )
}

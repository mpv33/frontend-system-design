import { cn } from '../../utilities'

export interface FooterProps {
  wide?: boolean
}

export function Footer({ wide = false }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div
        className={cn(
          'mx-auto flex flex-col gap-2 px-4 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6',
          wide ? 'max-w-[1600px]' : 'max-w-6xl',
        )}
      >
        <p>
          <span className="font-medium text-neutral-700">Frontend System Design</span> · Part of the{' '}
          <a
            href="https://interviewpro.info"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-neutral-300 underline-offset-2 transition-colors hover:text-neutral-900"
          >
            InterviewPro.info
          </a>{' '}
          A2Z Frontend module.
        </p>
        <p className="text-neutral-400">20 Problems · MIT License</p>
      </div>
    </footer>
  )
}

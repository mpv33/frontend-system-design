import type { ReactNode } from 'react'
import type { Difficulty, SeniorityLevel } from '../../types'
import { difficultyLabels } from '../../utilities/difficulty'

export interface FunctionalRequirement {
  text: string
  subItems?: string[]
}

export interface QualityAttribute {
  name: string
  description: string
}

export interface ProblemOverviewProps {
  id: number
  title: string
  summary: string
  difficulty: Difficulty
  level: SeniorityLevel
  duration: string
  tags: string[]
  brief: string
  description: string[]
  examples: string[]
  details: string[]
  task: string
  scenario: string[]
  functionalRequirements: FunctionalRequirement[]
  nonFunctionalRequirements: QualityAttribute[]
  constraints: string[]
  discussion: string[]
  deliverables: string[]
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={index} className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.85em] text-neutral-800">
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-neutral-900">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return part
      })}
    </>
  )
}

function Section({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 flex items-baseline gap-2 border-b border-neutral-200 pb-2 text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
        <span className="font-mono text-sm font-medium text-neutral-400">{number}.</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-neutral-700">
      {items.map((paragraph, index) => (
        <p key={index}>
          <RichText text={paragraph} />
        </p>
      ))}
    </div>
  )
}

function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-neutral-200 border-l-4 border-l-neutral-900 bg-neutral-50 px-4 py-4 sm:px-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">{label}</p>
      <p className="mt-1.5 text-base font-medium leading-relaxed text-neutral-900">{children}</p>
    </div>
  )
}

function BulletList({ items, marker = 'dot' }: { items: string[]; marker?: 'dot' | 'check' }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-relaxed text-neutral-700">
          {marker === 'check' ? (
            <span aria-hidden="true" className="mt-1 size-4 shrink-0 rounded-[3px] border border-neutral-300 bg-white" />
          ) : (
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-neutral-400" />
          )}
          <span>
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function NumberedList({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-relaxed text-neutral-700">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded bg-neutral-100 font-mono text-xs font-semibold text-neutral-600">
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">{item}</div>
        </li>
      ))}
    </ol>
  )
}

export function ProblemOverview({
  id,
  title,
  summary,
  difficulty,
  level,
  duration,
  tags,
  brief,
  description,
  examples,
  details,
  task,
  scenario,
  functionalRequirements,
  nonFunctionalRequirements,
  constraints,
  discussion,
  deliverables,
}: ProblemOverviewProps) {
  const number = String(id).padStart(2, '0')

  return (
    <div className="grid grid-cols-1 gap-8 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-8">
      <article className="min-w-0 space-y-10 sm:space-y-12">
        <header className="border-b border-neutral-200 pb-6 sm:pb-8">
          <ul className="flex flex-wrap items-center gap-2 text-xs font-medium" aria-label="Problem details">
            <li className="rounded border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-neutral-700">
              Problem {number}
            </li>
            <li className="rounded border border-neutral-200 px-2.5 py-0.5 text-neutral-700">
              {difficultyLabels[difficulty]}
            </li>
            <li className="rounded border border-neutral-200 px-2.5 py-0.5 text-neutral-700">{level}</li>
            <li className="rounded border border-neutral-200 px-2.5 py-0.5 text-neutral-600">{duration}</li>
          </ul>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{title}</h1>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">{summary}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
            {tags.map((tag) => (
              <li key={tag} className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">
                {tag}
              </li>
            ))}
          </ul>
        </header>

        <Section number={1} title="Problem Statement">
          <div className="space-y-5">
            <Callout label="Brief">{brief}</Callout>
            <Paragraphs items={description} />
            {examples.length > 0 && (
              <div className="rounded-lg border border-neutral-200 p-4 sm:p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">Examples</p>
                <BulletList items={examples} />
              </div>
            )}
            <Paragraphs items={details} />
            <Callout label="Your task">{task}</Callout>
          </div>
        </Section>

        <Section number={2} title="Interview Scenario">
          <div className="rounded-lg bg-neutral-50 p-4 sm:p-5">
            <Paragraphs items={scenario} />
          </div>
        </Section>

        <Section number={3} title="Functional Requirements">
          <NumberedList
            items={functionalRequirements.map((requirement) => (
              <>
                <RichText text={requirement.text} />
                {requirement.subItems && requirement.subItems.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {requirement.subItems.map((subItem) => (
                      <li key={subItem} className="rounded border border-neutral-200 px-2 py-0.5 text-xs text-neutral-600">
                        {subItem}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ))}
          />
        </Section>

        <Section number={4} title="Non-Functional Requirements">
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {nonFunctionalRequirements.map((quality) => (
              <div key={quality.name} className="rounded-lg border border-neutral-200 p-4">
                <dt className="font-semibold text-neutral-900">{quality.name}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-600">
                  <RichText text={quality.description} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section number={5} title="Constraints and Assumptions">
          <BulletList items={constraints} />
        </Section>

        <Section number={6} title="Expected Interview Discussion">
          <NumberedList items={discussion.map((question) => <RichText key={question} text={question} />)} />
        </Section>

        <Section number={7} title="Expected Deliverables">
          <BulletList items={deliverables} marker="check" />
        </Section>
      </article>

      <aside
        aria-label="Solution"
        className="flex min-w-0 flex-col rounded-xl border border-neutral-200 bg-neutral-50/60 lg:sticky lg:top-20 lg:min-h-[calc(100vh-7rem)]"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-neutral-900">Solution</h2>
          <span className="font-mono text-xs text-neutral-500">Prototype workspace</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
          <div className="w-full max-w-md rounded-lg border border-dashed border-neutral-300 bg-white px-6 py-10">
            <span className="inline-block rounded border border-neutral-300 bg-neutral-50 px-3 py-1 font-mono text-xs text-neutral-700">
              Coming soon
            </span>
            <p className="mt-4 text-base font-semibold text-neutral-900">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              A complete solution and working interactive prototype for {title} will be added here.
            </p>
          </div>
        </div>
      </aside>
    </div>
  )
}

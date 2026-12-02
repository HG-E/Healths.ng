import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Step {
  icon: LucideIcon
  title: string
  body: string
  /** Optional timing label, e.g. "WEEK 1". */
  when?: string
}

interface StepsProps {
  steps: Step[]
  /** Keep the timeline layout on wide screens too, for narrow columns. */
  stacked?: boolean
  className?: string
}

/** A numbered explainer: a timeline down the page on phones, cards in a row on wider screens. */
export function Steps({ steps, stacked, className }: StepsProps) {
  const columns = steps.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'

  return (
    <ol className={cn('grid gap-4', !stacked && columns, className)}>
      {steps.map(({ icon: Icon, title, body, when }, i) => (
        <li key={title} className="reveal relative flex">
          {/* Connector between steps, only while they are stacked. */}
          {i < steps.length - 1 && (
            <span aria-hidden="true" className={cn('absolute -bottom-4 left-[23px] top-14 w-0.5 bg-brand-teal/20', !stacked && 'md:hidden')} />
          )}
          <div className={cn('flex flex-1 gap-4', !stacked && 'md:flex-col md:rounded-2xl md:border md:bg-white md:p-6')}>
            <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-teal text-white">
              <Icon size={22} aria-hidden="true" />
              <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-brand-gold text-[11px] font-bold text-brand-charcoal">
                {i + 1}
              </span>
            </span>
            <span className="flex flex-col gap-1 text-brand-charcoal">
              {when && <span className="text-xs font-bold tracking-[0.1em] text-brand-teal">{when}</span>}
              <b className="font-display text-lg leading-snug">{title}</b>
              <span className="text-[15px] leading-normal text-brand-slate">{body}</span>
            </span>
          </div>
        </li>
      ))}
    </ol>
  )
}

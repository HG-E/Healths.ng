import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

// Shared building blocks of the v2 design system.

export const WRAP = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'

export function Wrap({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn(WRAP, className)}>{children}</div>
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('text-xs font-bold uppercase tracking-[0.12em] text-brand-teal', className)}>
      {children}
    </span>
  )
}

export const H1 = 'font-display text-[32px] font-extrabold leading-[1.12] md:text-5xl md:leading-[1.1]'
export const H2 = 'font-display text-2xl font-extrabold leading-tight md:text-[34px]'
export const LEAD = 'text-[17px] leading-relaxed md:text-[19px]'
export const CARD = 'rounded-2xl border bg-white p-6 md:p-7'

// Pill buttons: a 48px touch target, a press response, and no wasted padding.
const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-center text-[15px] font-bold leading-tight transition-[background-color,border-color,scale] duration-150 ease-out active:scale-[0.97] md:px-6 md:text-base'

export const BUTTON = {
  primary: cn(buttonBase, 'bg-brand-teal text-white hover:bg-brand-teal-dark'),
  gold: cn(buttonBase, 'bg-brand-gold text-brand-charcoal shadow-[0_6px_16px_rgba(232,160,32,0.3)] hover:bg-brand-gold-light'),
  outline: cn(buttonBase, 'border-2 border-brand-teal text-brand-teal hover:bg-brand-teal-50'),
  outlineWhite: cn(buttonBase, 'border-2 border-white text-white hover:bg-white/10'),
}

/** A standalone action that is not the main button: a compact tinted pill. */
export const ACTION =
  'inline-flex min-h-11 items-center gap-1.5 self-start rounded-full bg-brand-teal-50 px-4 text-sm font-bold text-brand-teal-dark transition-[background-color,scale] duration-150 hover:bg-[#d4ecec] active:scale-[0.97]'

/** A link inside a sentence. */
export const TEXT_LINK = 'font-bold text-brand-teal underline underline-offset-2 hover:text-brand-teal-dark'

interface ButtonLinkProps {
  href: string
  variant?: keyof typeof BUTTON
  className?: string
  children: React.ReactNode
}

export function ButtonLink({ href, variant = 'primary', className, children }: ButtonLinkProps) {
  // Filled buttons carry the arrow disc; outline buttons stay quiet beside them.
  const filled = variant === 'gold' || variant === 'primary'
  const classes = cn(BUTTON[variant], 'group max-sm:w-fit max-sm:max-w-full', filled && 'gap-2 py-1.5 pl-4 pr-1.5 text-left md:gap-3 md:pl-6 md:pr-1.5', className)
  const content = (
    <>
      {children}
      {filled && (
        <span
          aria-hidden="true"
          className={cn(
            'flex size-8 shrink-0 md:size-9 items-center justify-center rounded-full motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5',
            variant === 'gold' ? 'bg-brand-charcoal text-white' : 'bg-white text-brand-teal-dark'
          )}
        >
          <ArrowRight size={18} />
        </span>
      )}
    </>
  )
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}

export function VerifiedBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 self-start rounded-full bg-brand-teal-50 px-3 py-2 text-[13px] font-bold text-brand-teal-dark',
        className
      )}
    >
      <Check size={14} strokeWidth={3} className="shrink-0 text-brand-green" aria-hidden="true" />
      {children}
    </span>
  )
}

export function CtaBand({
  title,
  tone = 'teal',
  children,
}: {
  title: string
  tone?: 'teal' | 'charcoal'
  children: React.ReactNode
}) {
  return (
    <section className={cn('text-white', tone === 'teal' ? 'bg-brand-teal' : 'bg-brand-charcoal')}>
      <Wrap className="flex flex-col items-start justify-between gap-5 py-9 md:flex-row md:items-center md:py-14">
        <h2 className="max-w-[680px] font-display text-2xl font-extrabold leading-tight md:text-[30px]">{title}</h2>
        <div className="cta-row">{children}</div>
      </Wrap>
    </section>
  )
}

export function initials(name: string) {
  return name
    .replace(/^(Dr|Nurse|Pharm|Prof|Mr|Mrs|Ms)\.?\s+/i, '')
    .split(/\s+/)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

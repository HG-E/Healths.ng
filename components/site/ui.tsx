import Link from 'next/link'
import { Check } from 'lucide-react'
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

const buttonBase =
  'inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center font-bold transition-colors duration-150 ease-out'

export const BUTTON = {
  primary: cn(buttonBase, 'bg-brand-teal text-white hover:bg-brand-teal-dark'),
  gold: cn(buttonBase, 'bg-brand-gold text-brand-charcoal hover:bg-brand-gold-light'),
  outline: cn(buttonBase, 'border-2 border-brand-teal text-brand-teal hover:bg-brand-teal-50'),
  outlineWhite: cn(buttonBase, 'border-2 border-white text-white hover:bg-white/10'),
}

export const TEXT_LINK = 'font-bold text-brand-teal underline underline-offset-2 hover:text-brand-teal-dark'

interface ButtonLinkProps {
  href: string
  variant?: keyof typeof BUTTON
  className?: string
  children: React.ReactNode
}

export function ButtonLink({ href, variant = 'primary', className, children }: ButtonLinkProps) {
  const classes = cn(BUTTON[variant], className)
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {children}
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
      <Wrap className="flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <h2 className="max-w-[680px] font-display text-2xl font-extrabold leading-tight md:text-[30px]">{title}</h2>
        <div className="flex flex-wrap gap-3">{children}</div>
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

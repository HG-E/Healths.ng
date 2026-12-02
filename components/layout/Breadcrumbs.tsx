import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Crumb {
  label: string
  /** Leave out for the current page. */
  href?: string
}

/** One breadcrumb style for the whole site. On phones the trail scrolls sideways. Home is added for you. */
export function Breadcrumbs({ items, tone = 'light', className }: { items: Crumb[]; tone?: 'light' | 'dark'; className?: string }) {
  const chip = cn(
    'inline-flex min-h-9 items-center rounded-full px-3 text-[13px] font-bold',
    tone === 'dark' ? 'bg-white/10 text-white' : 'bg-brand-teal-50 text-brand-teal-dark'
  )

  return (
    <nav aria-label="Breadcrumb" className={cn('w-full min-w-0', className)}>
      <ol className="no-scrollbar flex items-center gap-1 overflow-x-auto whitespace-nowrap p-1">
        <li>
          <Link href="/" aria-label="Home" className={cn(chip, 'w-9 justify-center px-0')}>
            <Home size={16} aria-hidden="true" />
          </Link>
        </li>
        {items.map(({ label, href }) => (
          <li key={label} className="flex items-center gap-1">
            <ChevronRight size={14} className="shrink-0 opacity-60" aria-hidden="true" />
            {href ? (
              <Link href={href} className={chip}>{label}</Link>
            ) : (
              <span aria-current="page" className={cn(chip, 'block max-w-[60vw] truncate bg-transparent leading-9')}>{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

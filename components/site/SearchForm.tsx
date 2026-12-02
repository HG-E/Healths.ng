import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Searches the articles. A plain form, so it works before any script loads. */
export function SearchForm({ defaultValue, className }: { defaultValue?: string; className?: string }) {
  return (
    <form action="/articles" role="search" className={cn('flex w-full max-w-[520px] items-center gap-1 rounded-full border border-brand-field bg-white p-1.5 pl-4 shadow-[0_8px_24px_rgba(8,85,85,0.1)] focus-within:border-brand-teal', className)}>
      <Search size={19} className="shrink-0 text-brand-teal" aria-hidden="true" />
      <input
        type="search"
        name="q"
        required
        maxLength={80}
        defaultValue={defaultValue}
        aria-label="Search health articles"
        placeholder="Try “malaria”"
        className="h-11 min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-brand-slate/70"
      />
      <button type="submit" className="min-h-11 shrink-0 cursor-pointer rounded-full bg-brand-teal px-4 text-sm font-bold text-white hover:bg-brand-teal-dark">
        Search
      </button>
    </form>
  )
}

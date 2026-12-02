'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { SupplierCard } from './Parts'
import { BUTTON } from '@/components/site/ui'
import { FIELD } from '@/components/site/fields'
import { CATEGORIES, categoryLabel } from '@/lib/source/options'
import type { Supplier } from '@/lib/source/data'
import { cn } from '@/lib/utils'

export function SupplierDirectory({ suppliers }: { suppliers: Supplier[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [place, setPlace] = useState('')
  const places = [...new Set(suppliers.flatMap((s) => s.places))].sort()
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = suppliers.filter((s) => {
    const haystack = [s.name, s.summary, ...s.places, ...s.categories.map(categoryLabel)].join(' ').toLowerCase()
    return (!category || s.categories.includes(category)) && (!place || s.places.includes(place)) && words.every((w) => haystack.includes(w))
  })

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 md:grid-cols-[1fr_300px_200px]">
        <label className="relative">
          <span className="sr-only">Search suppliers</span>
          <Search size={18} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search suppliers" maxLength={100} className={cn(FIELD, 'pl-11')} />
        </label>
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className={FIELD}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <select aria-label="State" value={place} onChange={(e) => setPlace(e.target.value)} className={FIELD}>
          <option value="">All states</option>
          {places.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <p role="status" className="text-sm text-brand-slate">{shown.length} {shown.length === 1 ? 'supplier' : 'suppliers'}. Order is by number of checks, never by payment.</p>
      {shown.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => <SupplierCard key={s.slug} supplier={s} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed p-8 text-center">
          <p className="font-display text-xl font-bold">No match yet.</p>
          <p className="max-w-md text-brand-slate">Tell us what you need and we will look for it.</p>
          <Link href="/source/request" className={BUTTON.primary}>Request help</Link>
        </div>
      )}
    </div>
  )
}

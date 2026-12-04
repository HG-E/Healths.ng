'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/utils'
import { BUTTON } from '@/components/site/ui'
import { FIELD } from '@/components/site/fields'
import { track } from '@/lib/track'
import { useElapsed } from '@/lib/useElapsed'
import { TOO_FAST } from '@/lib/spam'

export function NewsletterForm({ stacked = false, source = 'website' }: { stacked?: boolean; source?: string }) {
  const id = useId()
  const elapsed = useElapsed()
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setState('sending')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), company_fax: form.get('company_fax'), source, elapsed: elapsed() }),
      })
      if (res.ok) track('newsletter_signup', { placement: source })
      if (res.ok) return setState('done')
      const body = await res.json().catch(() => null)
      setError(res.status === 429 || body?.error === TOO_FAST ? body.error : 'We could not subscribe you. Please check the address and try again.')
      setState('error')
    } catch {
      setError('We could not subscribe you. Please check your connection.')
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p role="status" className="font-bold text-brand-teal-dark">
        You are subscribed. Thank you.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className={cn('flex flex-wrap gap-3', stacked && 'flex-col')}>
      <label htmlFor={id} className="sr-only">Email address</label>
      <input
        id={id}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        className={cn(FIELD, 'rounded-full px-5', !stacked && 'min-w-0 flex-[1_1_240px]')}
      />
      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={state === 'sending'} className={cn(BUTTON.primary, 'min-h-[52px] disabled:opacity-60', !stacked && 'max-sm:w-full')}>
        {state === 'sending' ? 'Subscribing...' : 'Subscribe free'}
      </button>
      {state === 'error' && (
        <p role="alert" className="w-full text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  )
}

'use client'

import { useState } from 'react'
import { BUTTON } from '@/components/site/ui'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

export function UnsubscribeButton({ email, token }: { email: string; token: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const [manual, setManual] = useState(false)

  async function unsubscribe() {
    setState('sending')
    try {
      const res = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token }),
      })
      const body = await res.json().catch(() => null)
      if (res.ok) {
        setManual(!!body?.manual)
        return setState('done')
      }
      setError(body?.error ?? 'We could not complete this just now.')
    } catch {
      setError('Please check your connection and try again.')
    }
    setState('error')
  }

  if (state === 'done') {
    return <p role="status" className="font-bold text-brand-teal-dark">
        {manual ? `We have your request and will remove ${email}.` : `${email} is unsubscribed.`}
      </p>
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="break-all text-brand-slate">Stop sending the newsletter to <b className="text-brand-charcoal">{email}</b>?</p>
      <button type="button" onClick={unsubscribe} disabled={state === 'sending'} className={cn(BUTTON.primary, 'disabled:opacity-60')}>
        {state === 'sending' ? 'Unsubscribing...' : 'Unsubscribe'}
      </button>
      {state === 'error' && (
        <p role="alert" className="text-sm text-red-700">
          {error} You can also email <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>.
        </p>
      )}
    </div>
  )
}

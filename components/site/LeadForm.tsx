'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/site'
import { track, visitorSource } from '@/lib/track'
import { useElapsed } from '@/lib/useElapsed'
import { BUTTON, TEXT_LINK } from '@/components/site/ui'
import { FIELD } from '@/components/site/fields'

// One form for the free review, contact and "get featured" requests.
// Everything is sent to /api/contact.

export interface LeadField {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'select' | 'textarea'
  options?: string[]
  defaultValue?: string
  optional?: boolean
  autoComplete?: string
}

interface LeadFormProps {
  kind: 'review' | 'contact' | 'featured'
  title: string
  fields: LeadField[]
  submitLabel: string
  successMessage: string
  privacyNote: string
}

export function LeadForm({ kind, title, fields, submitLabel, successMessage, privacyNote }: LeadFormProps) {
  const id = useId()
  const elapsed = useElapsed()
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  // If sending fails, their answers go into the WhatsApp message so nothing is lost.
  const [rescue, setRescue] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    setState('sending')
    setRescue(
      [`Hello Healths.ng, I tried to use the form on your website (${title}).`]
        .concat(fields.flatMap(({ name, label }) => (values[name] ? [`${label}: ${values[name]}`] : [])))
        .join('\n')
        .slice(0, 1500)
    )
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, values: { ...values, source: visitorSource(), elapsed: elapsed() } }),
      })
      if (res.ok) {
        track('generate_lead', { form: kind })
        return setState('done')
      }
      const body = await res.json().catch(() => null)
      setError(body?.error ?? 'We could not send your request.')
      setState('error')
    } catch {
      setError('We could not send your request. Please check your connection.')
      setState('error')
    }
  }

  const card = 'flex flex-col gap-[18px] rounded-2xl border bg-white p-6 shadow-[0_8px_24px_rgba(26,26,46,0.08)] md:p-8'

  if (state === 'done') {
    return (
      <div role="status" className={card}>
        <p className="font-display text-2xl font-extrabold">Thank you.</p>
        <p className="leading-relaxed text-brand-slate">{successMessage}</p>
        <a href={whatsappLink(`Hello Healths.ng, I have just sent a request on your website (${title}).`)} target="_blank" rel="noopener noreferrer" className={BUTTON.primary}>
          Want it faster? Say hello on WhatsApp
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className={card}>
      <p className="font-display text-2xl font-extrabold">{title}</p>

      {fields.map(({ name, label, type = 'text', options, defaultValue, optional, autoComplete }) => {
        const fieldId = `${id}-${name}`
        const common = { id: fieldId, name, required: !optional, defaultValue }
        return (
          <div key={name} className="flex flex-col gap-1.5">
            <label htmlFor={fieldId} className="text-sm font-bold">
              {label}
              {optional && <span className="font-normal text-brand-slate"> (optional)</span>}
            </label>
            {type === 'select' ? (
              <select {...common} className={FIELD}>
                {options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : type === 'textarea' ? (
              <textarea {...common} rows={5} maxLength={4000} className={cn(FIELD, 'h-auto py-3')} />
            ) : (
              <input {...common} type={type} maxLength={300} autoComplete={autoComplete} className={FIELD} />
            )}
          </div>
        )
      })}

      {/* Honeypot: real visitors never see or fill this. */}
      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button type="submit" disabled={state === 'sending'} className={cn(BUTTON.primary, 'min-h-14 text-[17px] disabled:opacity-60')}>
        {state === 'sending' ? 'Sending...' : submitLabel}
      </button>

      {state === 'error' && (
        <p role="alert" className="text-sm leading-relaxed text-red-700">
          {error}{' '}
          <a href={whatsappLink(rescue)} target="_blank" rel="noopener noreferrer" className="font-bold underline">
            Send these details on WhatsApp instead.
          </a>
        </p>
      )}

      <p className="text-[13px] leading-relaxed text-brand-slate">
        {privacyNote} Read our <Link href="/privacy-policy" className={TEXT_LINK}>privacy policy</Link>.
      </p>
    </form>
  )
}

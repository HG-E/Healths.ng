'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/site'
import { track, visitorSource } from '@/lib/track'
import { useElapsed } from '@/lib/useElapsed'
import { BUTTON, ACTION, TEXT_LINK } from '@/components/site/ui'
import { FIELD } from '@/components/site/fields'

// The forms of Healths.ng Source. Large touch targets, and answers are kept in
// this browser tab until sent, so a dropped connection or reload loses nothing.

type Option = string | { value: string; label: string }

export type SourceField =
  | { type: 'heading'; label: string }
  | {
      type?: 'text' | 'email' | 'tel' | 'date' | 'textarea' | 'select' | 'radio' | 'checks' | 'check'
      name: string
      label: string
      options?: readonly Option[]
      defaultValue?: string
      optional?: boolean
      autoComplete?: string
      hint?: string
      maxLength?: number
    }

interface Props {
  kind: 'request' | 'hiring' | 'job' | 'event' | 'supplier' | 'survey' | 'review'
  title: string
  fields: SourceField[]
  submitLabel: string
  successTitle: string
  successMessage: string
  privacyNote: string
  /** Where the answers are sent. */
  endpoint?: string
  /** Extra values sent with the answers, such as a review token. */
  hidden?: Record<string, string>
}

const value = (o: Option) => (typeof o === 'string' ? o : o.value)
const label = (o: Option) => (typeof o === 'string' ? o : o.label)
const card = 'flex flex-col gap-[18px] rounded-2xl border bg-white p-5 shadow-[0_8px_24px_rgba(26,26,46,0.08)] md:p-8'
const choice = 'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[15px] leading-snug has-[:checked]:border-brand-teal has-[:checked]:bg-brand-teal-50'
const box = 'size-5 shrink-0 accent-brand-teal'
// Consent is always given afresh, so these are never saved or restored.
const NEVER_SAVED = ['company_fax', 'consent', 'allowed', 'updates', 'contactMe']

export function SourceForm({ kind, title, fields, submitLabel, successTitle, successMessage, privacyNote, hidden, endpoint = '/api/source' }: Props) {
  const id = useId()
  const elapsed = useElapsed()
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [rescue, setRescue] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const draft = `hng_draft_${kind}`

  // Put saved answers back. A value the link asked for (such as a category) wins.
  useEffect(() => {
    if (kind === 'review') return
    try {
      const saved: Record<string, string[]> = JSON.parse(sessionStorage.getItem(draft) ?? '{}')
      const preset = new Set(fields.flatMap((f) => ('name' in f && f.defaultValue ? [f.name] : [])))
      for (const el of Array.from(form.current?.elements ?? [])) {
        const field = el as HTMLInputElement
        const values = saved[field.name]
        if (!values || preset.has(field.name) || NEVER_SAVED.includes(field.name)) continue
        if (field.type === 'checkbox' || field.type === 'radio') field.checked = values.includes(field.value)
        else field.value = values[0]
      }
    } catch {}
    // Restore once, when the form first appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, kind])

  const saveDraft = useCallback(() => {
    if (kind === 'review' || !form.current) return
    const data = new FormData(form.current)
    const saved = Object.fromEntries([...new Set(data.keys())].filter((k) => !NEVER_SAVED.includes(k)).map((k) => [k, data.getAll(k)]))
    try {
      sessionStorage.setItem(draft, JSON.stringify(saved))
    } catch {}
  }, [draft, kind])

  useEffect(() => {
    if (state === 'done') done.current?.focus()
  }, [state])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'sending') return
    const data = new FormData(event.currentTarget)
    const values: Record<string, unknown> = Object.fromEntries(data)
    setRescue('')
    for (const f of fields) {
      if (f.type !== 'checks') continue
      values[f.name] = data.getAll(f.name)
      if (!f.optional && data.getAll(f.name).length === 0) {
        setError(`${f.label} Choose at least one.`)
        return setState('error')
      }
    }
    setState('sending')
    const forWhatsapp = [`Hello Healths.ng, I tried to use a form on your website (${title}).`]
      .concat(fields.flatMap((f) => ('name' in f && f.type !== 'check' && values[f.name] ? [`${f.label}: ${values[f.name]}`] : [])))
      .join('\n')
      .slice(0, 1500)
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, values: { ...values, ...hidden, source: visitorSource(), elapsed: elapsed() } }),
        signal: AbortSignal.timeout(30_000),
      })
      const body = await res.json().catch(() => null)
      if (res.ok) {
        track('generate_lead', { form: `source_${kind}` })
        try {
          sessionStorage.removeItem(draft)
        } catch {}
        setReference(body?.reference ?? '')
        return setState('done')
      }
      // WhatsApp is the fallback when our side fails, not a way round a form mistake.
      if (res.status >= 500 || res.status === 429) setRescue(forWhatsapp)
      setError(body?.error ?? 'We could not send this.')
      setState('error')
    } catch {
      setRescue(forWhatsapp)
      setError('We could not send this. Please check your connection. Your answers are still here.')
      setState('error')
    }
  }

  if (state === 'done') {
    const back = kind === 'hiring' ? ['/', 'Back to the home page'] : kind === 'job' ? ['/jobs', 'Back to jobs'] : kind === 'event' ? ['/events', 'Back to events'] : ['/source', 'Back to Source']
    return (
      <div ref={done} role="status" tabIndex={-1} className={card}>
        <p className="font-display text-2xl font-extrabold">{successTitle}</p>
        {reference && (
          <p className="rounded-xl bg-brand-teal-50 p-4">
            Your reference: <b className="select-all font-display text-xl">{reference}</b>
          </p>
        )}
        <p className="leading-relaxed text-brand-slate">{successMessage}</p>
        {kind !== 'review' && (
          <a href={whatsappLink(`Hello Healths.ng, I have just sent a form on your website (${title}).${reference ? ` Reference ${reference}.` : ''}`)} target="_blank" rel="noopener noreferrer" className={BUTTON.primary}>
            Say hello on WhatsApp
          </a>
        )}
        <Link href={back[0]} className={cn(ACTION, 'self-center')}>{back[1]}</Link>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={onSubmit} onInput={saveDraft} className={card}>
      <h2 className="font-display text-2xl font-extrabold">{title}</h2>

      {fields.map((f) => {
        if (f.type === 'heading') return <h3 key={f.label} className="border-t pt-4 text-lg font-extrabold">{f.label}</h3>
        const { name, type = 'text', options, defaultValue, optional, autoComplete, hint, maxLength } = f
        const fieldId = `${id}-${name}`
        const tag = optional && <span className="font-normal text-brand-slate"> (optional)</span>
        const help = hint && <span id={`${fieldId}-hint`} className="text-[13px] leading-snug text-brand-slate">{hint}</span>
        const describedBy = hint ? `${fieldId}-hint` : undefined

        if (type === 'check') {
          return (
            <label key={name} className={choice}>
              <input type="checkbox" name={name} value="yes" required={!optional} className={box} />
              <span>{f.label}</span>
            </label>
          )
        }
        if (type === 'radio' || type === 'checks') {
          return (
            <fieldset key={name} className="flex flex-col gap-2" aria-describedby={describedBy}>
              <legend className="mb-2 text-sm font-bold">{f.label}{tag}</legend>
              {help}
              <div className={cn('grid gap-2', type === 'radio' ? 'grid-cols-[repeat(auto-fit,minmax(56px,1fr))]' : 'sm:grid-cols-2')}>
                {options?.map((o) => (
                  <label key={value(o)} className={cn(choice, type === 'radio' && 'justify-center gap-2 px-1.5')}>
                    <input type={type === 'radio' ? 'radio' : 'checkbox'} name={name} value={value(o)} required={type === 'radio' && !optional} className={box} />
                    <span>{label(o)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )
        }

        const common = { id: fieldId, name, required: !optional, 'aria-describedby': describedBy }
        return (
          <div key={name} className="flex flex-col gap-1.5">
            <label htmlFor={fieldId} className="text-sm font-bold">{f.label}{tag}</label>
            {type === 'select' ? (
              <select {...common} defaultValue={defaultValue ?? ''} className={FIELD}>
                <option value="" disabled>Choose one</option>
                {options?.map((o) => <option key={value(o)} value={value(o)}>{label(o)}</option>)}
              </select>
            ) : type === 'textarea' ? (
              <textarea {...common} defaultValue={defaultValue} rows={4} maxLength={maxLength ?? 2000} className={cn(FIELD, 'h-auto py-3')} />
            ) : (
              <input {...common} defaultValue={defaultValue} type={type} maxLength={maxLength ?? 200} autoComplete={autoComplete} className={FIELD} />
            )}
            {help}
          </div>
        )
      })}

      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {state === 'error' && (
        <p role="alert" className="rounded-xl bg-red-50 p-3.5 text-sm leading-relaxed text-red-800">
          {error}{' '}
          {rescue && kind !== 'review' && (
            <a href={whatsappLink(rescue)} target="_blank" rel="noopener noreferrer" className="font-bold underline">
              Send these details on WhatsApp instead.
            </a>
          )}
        </p>
      )}

      <button type="submit" disabled={state === 'sending'} className={cn(BUTTON.primary, 'min-h-14 text-[17px] disabled:opacity-60')}>
        {state === 'sending' ? 'Sending...' : submitLabel}
      </button>

      <p className="text-[13px] leading-relaxed text-brand-slate">
        {privacyNote} Read our <Link href="/privacy-policy" className={TEXT_LINK}>privacy policy</Link>.
      </p>
    </form>
  )
}

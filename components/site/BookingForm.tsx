'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2 } from 'lucide-react'
import { whatsappLink } from '@/lib/site'
import { track, visitorSource } from '@/lib/track'
import { useElapsed } from '@/lib/useElapsed'
import { BUTTON, TEXT_LINK } from '@/components/site/ui'
import { FIELD } from '@/components/site/fields'
import { PHONE, isPastDate } from '@/lib/validate'
import { cn } from '@/lib/utils'

const bookingSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z.string().trim().regex(PHONE, 'Please enter a valid phone number'),
  organization: z.string().optional(),
  serviceType: z.string().min(1, 'Please choose what you need help with'),
  preferredDate: z.string().refine((d) => !d || !isPastDate(d), 'Please choose a date from today onwards').optional(),
  preferredTime: z.string().optional(),
  message: z.string().max(4000).optional(),
  company_fax: z.string().optional(),
})

type BookingData = z.infer<typeof bookingSchema>

const services = [
  ['healthcare-digital', 'Healthcare website / digital presence'],
  ['professional-visibility', 'Researcher / professional visibility'],
  ['conference-institutional', 'Conference or institutional website'],
  ['health-media', 'Health media and content'],
  ['training', 'Training and capacity building'],
  ['consulting', 'Brand and media consulting'],
  ['general', 'General discovery call'],
]

const times = [
  ['9am-11am', '9:00 – 11:00 AM (WAT)'],
  ['11am-1pm', '11:00 AM – 1:00 PM (WAT)'],
  ['2pm-4pm', '2:00 – 4:00 PM (WAT)'],
  ['4pm-6pm', '4:00 – 6:00 PM (WAT)'],
]

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
        {optional && <span className="font-normal text-brand-slate"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm text-red-700">{error}</p>}
    </div>
  )
}

export function BookingForm() {
  const elapsed = useElapsed()
  const [success, setSuccess] = useState(false)
  const [failed, setFailed] = useState<{ reason: string; message: string }>()
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<BookingData>({ resolver: zodResolver(bookingSchema) })

  const onSubmit = async (data: BookingData) => {
    const message = `Hello Healths.ng, I tried to book a call on your website.\nName: ${data.fullName}\nPhone: ${data.phone}\nEmail: ${data.email}`
    setFailed(undefined)
    try {
      const res = await fetch('/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, source: visitorSource(), elapsed: elapsed() }) })
      if (res.ok) {
        track('generate_lead', { form: 'booking' })
        setSuccess(true)
        return reset()
      }
      const body = await res.json().catch(() => null)
      setFailed({ reason: body?.error ?? 'We could not send your booking.', message })
    } catch {
      setFailed({ reason: 'We could not send your booking. Please check your connection.', message })
    }
  }

  if (success) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 size={44} className="text-brand-green" aria-hidden="true" />
        <p className="font-display text-xl font-extrabold">Booking request sent</p>
        <p className="text-brand-slate">We confirm within 24 business hours.</p>
        <button type="button" onClick={() => setSuccess(false)} className={cn(BUTTON.outline, 'mt-2 cursor-pointer')}>Make another booking</button>
      </div>
    )
  }

  const props = (name: keyof BookingData) => ({
    id: `bf-${name}`,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `bf-${name}-error` : undefined,
    ...register(name),
  })
  const field = cn(FIELD, 'min-w-0 aria-[invalid=true]:border-red-600')

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="bf-fullName" label="Your name" error={errors.fullName?.message}>
          <input {...props('fullName')} autoComplete="name" className={field} />
        </Field>
        <Field id="bf-email" label="Email" error={errors.email?.message}>
          <input {...props('email')} type="email" autoComplete="email" className={field} />
        </Field>
        <Field id="bf-phone" label="Phone or WhatsApp number" error={errors.phone?.message}>
          <input {...props('phone')} type="tel" autoComplete="tel" className={field} />
        </Field>
        <Field id="bf-organization" label="Organisation" optional>
          <input {...props('organization')} autoComplete="organization" maxLength={200} className={field} />
        </Field>
      </div>
      <Field id="bf-serviceType" label="What do you need help with?" error={errors.serviceType?.message}>
        <select {...props('serviceType')} defaultValue="" className={field}>
          <option value="" disabled>Choose one</option>
          {services.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="bf-preferredDate" label="Preferred date" optional error={errors.preferredDate?.message}>
          <input {...props('preferredDate')} type="date" className={cn(field, 'appearance-none')} />
        </Field>
        <Field id="bf-preferredTime" label="Preferred time" optional>
          <select {...props('preferredTime')} className={field}>
            <option value="">Any time</option>
            {times.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
      </div>
      <Field id="bf-message" label="Anything we should know" optional>
        <textarea {...props('message')} rows={3} maxLength={4000} className={cn(field, 'h-auto py-3')} />
      </Field>
      {/* Honeypot: real visitors never see or fill this. */}
      <input type="text" {...register('company_fax')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={isSubmitting} className={cn(BUTTON.gold, 'min-h-14 cursor-pointer text-[17px] disabled:opacity-60')}>
        {isSubmitting ? 'Sending...' : 'Book my free call'}
      </button>
      {failed && (
        <p role="alert" className="text-sm leading-relaxed text-red-700">
          {failed.reason}{' '}
          <a href={whatsappLink(failed.message)} target="_blank" rel="noopener noreferrer" className="font-bold underline">Send these details on WhatsApp instead.</a>
        </p>
      )}
      <p className="text-[13px] leading-relaxed text-brand-slate">
        We use your details only to arrange the call. Read our <a href="/privacy-policy" className={TEXT_LINK}>privacy policy</a>.
      </p>
    </form>
  )
}

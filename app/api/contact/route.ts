import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient, databaseConfigured } from '@/lib/supabase/server'
import { resend, buildContactNotificationEmail, buildContactAutoReply } from '@/lib/resend/client'
import { guard } from '@/lib/guard'
import { PHONE } from '@/lib/validate'
import { TOO_FAST, looksRandom, tooFast } from '@/lib/spam'

const KINDS = {
  review: { subject: 'Free Digital Presence Review', sourcePage: '/free-review' },
  contact: { subject: 'General enquiry', sourcePage: '/contact' },
  featured: { subject: 'Get featured application', sourcePage: '/get-featured' },
} as const

const value = z.string().trim().max(4000).optional()

const schema = z.object({
  kind: z.enum(['review', 'contact', 'featured']),
  values: z.object({
    fullName: z.string().trim().min(2, 'Please enter your name.').max(200),
    reach: value, // email or WhatsApp number
    email: value,
    phone: value,
    organization: value,
    profile: value,
    link: value,
    topic: value,
    profession: value,
    registration: value,
    city: value,
    message: value,
    company_fax: value, // honeypot
    source: value, // where the visitor came from
    elapsed: z.number().optional(),
  }),
})

const LABELS = {
  profile: 'Describes themselves as',
  link: 'Website or social link',
  profession: 'Profession or specialty',
  registration: 'Registration body and number',
  city: 'City',
} as const

const isEmail = (s: string) => z.email().safeParse(s).success
const isPhone = (s: string) => PHONE.test(s)

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'contact')
  if (refused) return refused

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid form data.' }, { status: 400 })
  }

  const { kind, values: v } = parsed.data
  if (v.company_fax) return NextResponse.json({ success: true })
  if (tooFast(v.elapsed)) return NextResponse.json({ error: TOO_FAST }, { status: 400 })
  const suspect = looksRandom(v.fullName, v.message)

  const reach = v.reach ?? ''
  const email = v.email || (isEmail(reach) ? reach : '')
  const phone = v.phone || (isPhone(reach) ? reach : '')
  if (email && !isEmail(email)) {
    return NextResponse.json({ error: 'Please check your email address.' }, { status: 400 })
  }
  if (phone && !isPhone(phone)) {
    return NextResponse.json({ error: 'Please check your WhatsApp number.' }, { status: 400 })
  }
  if (!email && !phone) {
    return NextResponse.json({ error: 'Please give us an email address or WhatsApp number.' }, { status: 400 })
  }

  const subject = v.topic ? `${KINDS[kind].subject}: ${v.topic}` : KINDS[kind].subject
  const details = (Object.keys(LABELS) as (keyof typeof LABELS)[])
    .filter((key) => v[key])
    .map((key) => `${LABELS[key]}: ${v[key]}`)
  if (v.source) details.push(`Came from: ${v.source}`)
  const message = [v.message, ...details].filter(Boolean).join('\n') || subject

  const lead = {
    fullName: v.fullName,
    email,
    phone: phone || undefined,
    organization: v.organization || undefined,
    serviceInterest: subject,
    message,
    sourcePage: KINDS[kind].sourcePage,
  }

  let saved = false
  if (databaseConfigured()) try {
    const supabase = await createServiceClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from('contact_submissions') as any).insert({
      full_name: lead.fullName,
      email: lead.email,
      phone: lead.phone ?? null,
      organization: lead.organization ?? null,
      service_interest: lead.serviceInterest,
      message: lead.message,
      source_page: lead.sourcePage,
    })
    if (error) console.error('Supabase insert error:', error)
    saved = !error
  } catch (error) {
    console.error('Supabase unavailable:', error)
  }

  const notice = buildContactNotificationEmail(lead)
  let notified = false
  try {
    const { error } = await resend.emails.send({ ...notice, subject: `${suspect ? '[Likely spam] ' : ''}${notice.subject}` })
    if (error) console.error('Resend notification error:', error)
    notified = !error
  } catch (error) {
    console.error('Resend unavailable:', error)
  }

  // Never tell someone we have their request when we do not.
  if (!saved && !notified) {
    return NextResponse.json({ error: 'We could not receive your request just now.' }, { status: 502 })
  }

  // Filler text gets no auto-reply: the address is probably someone else's.
  if (email && !suspect) {
    try {
      await resend.emails.send(buildContactAutoReply(email, lead.fullName, kind))
    } catch (error) {
      console.error('Resend auto-reply error:', error)
    }
  }

  return NextResponse.json({ success: true })
}

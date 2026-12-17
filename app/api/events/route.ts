import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { guard } from '@/lib/guard'
import { PHONE } from '@/lib/validate'
import { PLACES } from '@/lib/source/options'
import { sendConfirmation, sendToTeam } from '@/lib/source/email'
import { newReference } from '@/lib/source/token'
import { TOO_FAST, looksRandom, tooFast } from '@/lib/spam'
import { feeWarning, lagosToday, parseApply, plain } from '@/lib/jobs/rules'
import { EVENT_COSTS, EVENT_FORMATS, EVENT_TYPES, eventDateOk, eventSlug } from '@/lib/events/rules'

// An event sent from the website. It is NOT published by this route: it is
// emailed to the team, who check it and save it as a file only if they approve.
// Nothing is stored here, so nothing waiting for approval can leak.

const short = z.string().trim().max(200, 'One of your answers is too long.')
const agreed = (message: string) => z.literal('yes', message)
const optionalEmail = z.union([z.literal(''), z.email().max(200)], 'Please check your email address.').optional()
const optionalPhone = z.union([z.literal(''), z.string().trim().regex(PHONE)], 'Please check your WhatsApp number.').optional()

const schema = z.object({
  title: short.min(5, 'Give the event a name.'),
  organiser: short.min(2, 'Tell us who is organising it.'),
  type: z.enum(EVENT_TYPES, 'Please choose the kind of event.'),
  format: z.enum(EVENT_FORMATS, 'Please say if it is in person or online.'),
  place: z.union([z.literal(''), z.enum(PLACES)]).optional(),
  venue: short.optional(),
  date: z.string().trim(),
  time: z.string().trim().max(40, 'The time is too long.').optional(),
  details: z.string().trim().min(30, 'Tell us a little more about the event (at least 30 characters).').max(2000, 'The description is too long.'),
  cost: z.enum(EVENT_COSTS, 'Please say if it is free or paid.'),
  link: z.string().trim().max(300, 'The way to join is too long.'),
  fullName: short.min(2, 'Please enter your name.'),
  email: optionalEmail,
  phone: optionalPhone,
  allowed: agreed('Please confirm this is a real event.'),
  consent: agreed('Please agree that we may show the event once approved.'),
})

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })
const yaml = (value: string) => JSON.stringify(value)

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'events', 5)
  if (refused) return refused

  const body = z.object({ values: z.record(z.string(), z.unknown()) }).safeParse(await request.json().catch(() => null))
  if (!body.success) return fail('Invalid request.')
  const values = body.data.values
  if (values.company_fax) return NextResponse.json({ success: true })
  if (tooFast(values.elapsed)) return fail(TOO_FAST)

  const parsed = schema.safeParse(values)
  if (!parsed.success) return fail(parsed.error.issues[0].message)
  const v = parsed.data
  if (!v.email && !v.phone) return fail('Please give us an email address or WhatsApp number.')

  const today = lagosToday()
  if (!eventDateOk(v.date, today)) return fail('Please choose a date from today up to one year ahead.')
  const inPerson = v.format !== 'Online'
  if (inPerson && (!v.place || !v.venue?.trim())) return fail('An event that meets in person needs a state and a place.')
  const link = parseApply(v.link)
  if (!link) return fail('How to join or sign up must be an email address, a phone or WhatsApp number, or a web address starting with https://')

  const reference = newReference().replace('HNGS-', 'HNGE-')
  const slug = eventSlug(v.title, v.organiser, reference)
  // Ticket prices are normal for a paid event. A "free" event that asks for money is not.
  const risk = v.cost === 'Free' ? feeWarning(v.title, v.organiser, v.details, v.link) : null
  const suspect = looksRandom(v.fullName, v.title, v.organiser)
  const details = plain(v.details, 2000)
  const time = plain(v.time ?? '', 40)
  const venue = inPerson ? plain(v.venue ?? '', 200) : ''
  const place = inPerson ? v.place ?? '' : ''

  // Only what the public may see. The sender's own details stay in this email.
  const publicFile = [
    `title: ${yaml(plain(v.title, 120))}`,
    'published: false',
    `organiser: ${yaml(plain(v.organiser, 120))}`,
    `type: ${yaml(v.type)}`,
    `format: ${yaml(v.format)}`,
    `place: ${yaml(place)}`,
    `venue: ${yaml(venue)}`,
    `date: '${v.date}'`,
    `time: ${yaml(time)}`,
    `details: ${yaml(details)}`,
    `cost: ${yaml(v.cost)}`,
    `link: ${yaml(link.value)}`,
    `postedAt: '${today}'`,
  ].join('\n')

  const sent = await sendToTeam(
    `${suspect ? '[Likely spam] ' : ''}${risk ? '[CHECK FIRST] ' : ''}Event to review ${reference}: ${v.title} (${v.organiser})`,
    [
      ['Reference', reference], ['Event', v.title], ['Organiser', v.organiser], ['Kind', v.type], ['Format', v.format],
      ['State', place], ['Place', venue], ['Date', v.date], ['Time', time], ['Cost', v.cost], ['Description', details],
      ['How to join (public)', link.value], ['Sent by', v.fullName], ['Email', v.email], ['WhatsApp', v.phone],
      ['Suggested file', `content/events/${slug}.yaml`],
    ],
    {
      phone: v.phone,
      name: v.fullName,
      warning: [
        risk ? `Look closely: this event is marked free but ${risk}.` : '',
        'NOTHING IS PUBLIC. To approve: check the organiser and event are real and the contact matches, save the block below as the suggested file, change published to true, then commit and push. To reject: do nothing, and reply if you wish. Never save the sender\'s own contact details in the file.',
      ].filter(Boolean).join(' '),
      block: publicFile,
    }
  )
  if (!sent) return fail('We could not receive this just now.', 502)

  if (v.email && !suspect) {
    await sendConfirmation(
      v.email, v.fullName, `We have your event. Your reference is ${reference}.`,
      [
        'It is not on the website yet. A person checks every event first.',
        'We may change the wording or ask you a question before it goes live.',
        'We tell you when it is live, or if we cannot list it. It comes down by itself after the event date.',
      ],
      'We received your event | Healths.ng',
    )
  }
  return NextResponse.json({ success: true, reference })
}

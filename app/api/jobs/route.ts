import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { guard } from '@/lib/guard'
import { PHONE } from '@/lib/validate'
import { PLACES, WORKERS, WORK_TYPES } from '@/lib/source/options'
import { sendConfirmation, sendToTeam } from '@/lib/source/email'
import { newReference } from '@/lib/source/token'
import { TOO_FAST, looksRandom, tooFast } from '@/lib/spam'
import { CLOSING_CHOICES, closesOn, feeWarning, lagosToday, parseApply, plain, slugFor } from '@/lib/jobs/rules'

// A job post sent from the website. It is NOT published by this route: it is
// emailed to the team, who check it and save it as a file only if they approve.
// Nothing is stored here, so nothing waiting for approval can leak.

const short = z.string().trim().max(200, 'One of your answers is too long.')
const agreed = (message: string) => z.literal('yes', message)
const optionalEmail = z.union([z.literal(''), z.email().max(200)], 'Please check your email address.').optional()
const optionalPhone = z.union([z.literal(''), z.string().trim().regex(PHONE)], 'Please check your WhatsApp number.').optional()

const schema = z.object({
  title: short.min(5, 'Give the job a title.'),
  employer: short.min(2, 'Tell us who the employer is.'),
  worker: z.enum(WORKERS, 'Please choose the kind of worker.'),
  workType: z.enum(WORK_TYPES, 'Please choose the type of work.'),
  place: z.enum(PLACES, 'Please choose a state.'),
  details: z.string().trim().min(30, 'Tell us a little more about the job (at least 30 characters).').max(2000, 'The job description is too long.'),
  apply: z.string().trim().max(300, 'The way to apply is too long.'),
  closesIn: z.enum(CLOSING_CHOICES, 'Please say when applications close.'),
  fullName: short.min(2, 'Please enter your name.'),
  email: optionalEmail,
  phone: optionalPhone,
  allowed: agreed('Please confirm this is a real job and that no applicant will be asked to pay.'),
  consent: agreed('Please agree that we may show the job once approved.'),
})

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })
const yaml = (value: string) => JSON.stringify(value)

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'jobs', 5)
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
  const apply = parseApply(v.apply)
  if (!apply) return fail('How to apply must be an email address, a phone or WhatsApp number, or a web address starting with https://')

  const today = lagosToday()
  const closes = closesOn(v.closesIn, today)
  const reference = newReference().replace('HNGS-', 'HNGJ-')
  const slug = slugFor(v.title, v.employer, reference)
  const risk = feeWarning(v.title, v.employer, v.details, v.apply)
  const suspect = looksRandom(v.fullName, v.title, v.employer)
  const details = plain(v.details, 2000)

  // Only what the public may see. The sender's own details stay in this email.
  const publicFile = [
    `title: ${yaml(plain(v.title, 120))}`,
    'published: false',
    `employer: ${yaml(plain(v.employer, 120))}`,
    `worker: ${yaml(v.worker)}`,
    `workType: ${yaml(v.workType)}`,
    `place: ${yaml(v.place)}`,
    `details: ${yaml(details)}`,
    `howToApply: ${yaml(apply.value)}`,
    `postedAt: '${today}'`,
    `closes: '${closes}'`,
  ].join('\n')

  const sent = await sendToTeam(
    `${suspect ? '[Likely spam] ' : ''}${risk ? '[CHECK FIRST] ' : ''}Job post to review ${reference}: ${v.title} (${v.employer})`,
    [
      ['Reference', reference], ['Job', v.title], ['Employer', v.employer], ['Worker', v.worker], ['Type of work', v.workType],
      ['State', v.place], ['Description', details], ['How to apply (public)', apply.value], ['Closes', closes ?? undefined],
      ['Sent by', v.fullName], ['Email', v.email], ['WhatsApp', v.phone], ['Suggested file', `content/jobs/${slug}.yaml`],
    ],
    {
      phone: v.phone,
      name: v.fullName,
      warning: [
        risk ? `Look closely: this listing ${risk}.` : '',
        'NOTHING IS PUBLIC. To approve: check the employer is real and the contact matches, save the block below as the suggested file, change published to true, then commit and push. To reject: do nothing, and reply if you wish. Never save the sender\'s own contact details in the file.',
      ].filter(Boolean).join(' '),
      block: publicFile,
    }
  )
  if (!sent) return fail('We could not receive this just now.', 502)

  if (v.email && !suspect) {
    await sendConfirmation(
      v.email, v.fullName, `We have your job post. Your reference is ${reference}.`,
      [
        'It is not on the website yet. A person checks every listing first.',
        'We may change the wording or ask you a question before it goes live.',
        'We tell you when it is live, or if we cannot list it.',
      ],
      'We received your job post | Healths.ng',
    )
  }
  return NextResponse.json({ success: true, reference })
}

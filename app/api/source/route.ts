import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { guard } from '@/lib/guard'
import { PHONE } from '@/lib/validate'
import { once, release } from '@/lib/source/once'
import { CATEGORIES, categoryLabel, DURATIONS, PLACES, URGENCY, WORKERS, WORK_TYPES } from '@/lib/source/options'
import { needsCloseCheck } from '@/lib/source/safety'
import { csvLine, sendConfirmation, sendToTeam, type Row } from '@/lib/source/email'
import { newReference, readInvite } from '@/lib/source/token'
import { getSupplier } from '@/lib/source/data'
import { TOO_FAST, looksRandom, tooFast } from '@/lib/spam'

const short = z.string().trim().max(200, 'One of your answers is too long.')
const long = z.string().trim().max(2000, 'One of your answers is too long.')
const category = z.enum(CATEGORIES.map((c) => c.value) as [string, ...string[]], 'Please choose a category.')
const place = z.enum(PLACES, 'Please choose a state.')
const agreed = (message: string) => z.literal('yes', message)
const optionalEmail = z.union([z.literal(''), z.email().max(200)], 'Please check your email address.').optional()
const optionalPhone = z.union([z.literal(''), z.string().trim().regex(PHONE)], 'Please check your WhatsApp number.').optional()

const contact = { fullName: short.min(2, 'Please enter your name.'), email: optionalEmail, phone: optionalPhone }

const requestSchema = z.object({
  ...contact,
  category,
  item: short.min(3, 'Tell us what you need.'),
  details: long.optional(),
  quantity: short.optional(),
  place,
  urgency: z.enum(URGENCY, 'Please say how soon you need it.'),
  budget: short.optional(),
  organisation: short.optional(),
  supplier: short.optional(),
  consent: agreed('Please agree to how we use your details.'),
  allowed: agreed('Please confirm your request has no restricted items.'),
  updates: z.string().max(10).optional(),
})

const hiringSchema = z.object({
  ...contact,
  worker: z.enum(WORKERS, 'Please choose the kind of worker.'),
  role: long.min(5, 'Describe the role in a few words.'),
  quantity: short.optional(),
  workType: z.enum(WORK_TYPES, 'Please choose the type of work.'),
  place,
  urgency: z.enum(URGENCY, 'Please say when they should start.'),
  pay: short.optional(),
  organisation: short.optional(),
  allowed: agreed('Please confirm this is a real job and that no candidate will be asked for a fee.'),
  consent: agreed('Please agree to how we use your details.'),
})

const supplierSchema = z.object({
  ...contact,
  business: short.min(2, 'Please enter the business name.'),
  registration: short.min(3, 'Please enter your registration number.'),
  address: short.min(8, 'Please enter a street address.'),
  place,
  categories: z.array(category).min(1, 'Choose at least one category.').max(CATEGORIES.length),
  offer: long.min(20, 'Tell us a little more about what you supply (at least 20 characters).'),
  website: short.optional(),
  authorisations: long.optional(),
  consent: agreed('Please agree to the checks and terms.'),
})

const surveySchema = z.object({
  category,
  struggle: long.min(5, 'Tell us what you struggled to get.'),
  took: z.enum(DURATIONS, 'Please say how long it took.'),
  wrong: long.optional(),
  recommend: long.optional(),
  place,
  role: short.optional(),
  fullName: short.optional(),
  email: optionalEmail,
  phone: optionalPhone,
  contactMe: z.string().max(10).optional(),
  updates: z.string().max(10).optional(),
  consent: agreed('Please agree to how we use your answers.'),
})

const reviewSchema = z.object({
  token: z.string().max(600),
  rating: z.enum(['1', '2', '3', '4', '5'], 'Please choose a rating.'),
  onTime: z.enum(['yes', 'no'], 'Was it on time?'),
  asDescribed: z.enum(['yes', 'no'], 'Was it as described?'),
  comment: z.string().trim().max(800, 'Please keep your comment under 800 characters.').optional(),
  reviewer: z.string().trim().max(80).optional(),
  consent: agreed('Please agree that we may publish this.'),
})

const body = z.object({
  kind: z.enum(['request', 'hiring', 'supplier', 'survey', 'review']),
  values: z.record(z.string(), z.unknown()),
})

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })
const unsent = () => fail('We could not receive this just now.', 502)
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' })

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'source', 8)
  if (refused) return refused

  const outer = body.safeParse(await request.json().catch(() => null))
  if (!outer.success) return fail('Invalid request.')
  const { kind, values } = outer.data
  // Honeypot: people never see this field.
  if (values.company_fax) return NextResponse.json({ success: true })
  if (tooFast(values.elapsed)) return fail(TOO_FAST)
  const from = typeof values.source === 'string' ? values.source.slice(0, 250) : undefined

  if (kind === 'request') {
    const parsed = requestSchema.safeParse(values)
    if (!parsed.success) return fail(parsed.error.issues[0].message)
    const v = parsed.data
    if (!v.email && !v.phone) return fail('Please give us an email address or WhatsApp number.')
    const reference = newReference()
    const flagged = needsCloseCheck(v.item, v.details)
    const suspect = looksRandom(v.fullName, v.item, v.details)
    const rows: Row[] = [
      ['Reference', reference], ['Need', v.item], ['Category', categoryLabel(v.category)], ['Details', v.details],
      ['Quantity', v.quantity], ['State', v.place], ['Needed', v.urgency], ['Budget', v.budget],
      ['Preferred supplier', v.supplier], ['Name', v.fullName], ['Organisation', v.organisation],
      ['Email', v.email], ['WhatsApp', v.phone], ['Wants updates', v.updates === 'yes' ? 'Yes' : 'No'], ['Came from', from],
    ]
    const sent = await sendToTeam(`${suspect ? '[Likely spam] ' : ''}${flagged ? '[CHECK FIRST] ' : ''}Source request ${reference}: ${v.item}`, rows, {
      phone: v.phone,
      name: v.fullName,
      warning: flagged ? 'Possible restricted item. Read carefully and do not pass to any supplier until a person has cleared it.' : undefined,
      block: csvLine([today(), reference, v.item, categoryLabel(v.category), v.place, v.urgency, v.fullName, v.organisation, v.email, v.phone]),
    })
    if (!sent) return unsent()
    // Filler text gets no confirmation: the address is probably someone else's.
    if (v.email && !suspect) {
      await sendConfirmation(v.email, v.fullName, `We have your request. Your reference is ${reference}.`, [
        'A person reads your request and may ask a question.',
        'We look for suppliers and tell you what we have and have not checked about them.',
        'You decide whether to go ahead. Asking for help is free.',
      ])
    }
    return NextResponse.json({ success: true, reference })
  }

  if (kind === 'hiring') {
    const parsed = hiringSchema.safeParse(values)
    if (!parsed.success) return fail(parsed.error.issues[0].message)
    const v = parsed.data
    if (!v.email && !v.phone) return fail('Please give us an email address or WhatsApp number.')
    const reference = newReference()
    const suspect = looksRandom(v.fullName, v.role)
    const sent = await sendToTeam(`${suspect ? '[Likely spam] ' : ''}Hiring request ${reference}: ${v.worker} (${v.place})`, [
      ['Reference', reference], ['Worker', v.worker], ['Role', v.role], ['How many', v.quantity], ['Type of work', v.workType],
      ['State', v.place], ['Start', v.urgency], ['Pay offered', v.pay], ['Name', v.fullName], ['Organisation', v.organisation],
      ['Email', v.email], ['WhatsApp', v.phone], ['Came from', from],
    ], {
      phone: v.phone,
      name: v.fullName,
      warning: 'Nothing here is checked yet. Confirm the employer and the job are real before sharing any candidate.',
      block: csvLine([today(), reference, v.worker, v.workType, v.place, v.urgency, v.fullName, v.organisation, v.email, v.phone]),
    })
    if (!sent) return unsent()
    if (v.email && !suspect) {
      await sendConfirmation(v.email, v.fullName, `We have your hiring request. Your reference is ${reference}.`, [
        'A person reads your request and may ask a question.',
        'We look for people who may suit the role. We ask you before sharing anyone with you, and ask them before sharing their details.',
        'Asking is free. You pay only if we help you fill the role.',
      ], 'We received your hiring request | Healths.ng')
    }
    return NextResponse.json({ success: true, reference })
  }

  if (kind === 'supplier') {
    const parsed = supplierSchema.safeParse(values)
    if (!parsed.success) return fail(parsed.error.issues[0].message)
    const v = parsed.data
    if (!v.email && !v.phone) return fail('Please give us an email address or WhatsApp number.')
    const suspect = looksRandom(v.fullName, v.offer)
    const sent = await sendToTeam(`${suspect ? '[Likely spam] ' : ''}Source supplier application: ${v.business}`, [
      ['Business', v.business], ['Registration', v.registration], ['Address', v.address], ['State', v.place],
      ['Categories', v.categories.map(categoryLabel).join(', ')], ['Offer', v.offer], ['Website', v.website],
      ['Authorisations', v.authorisations], ['Contact', v.fullName], ['Email', v.email], ['WhatsApp', v.phone], ['Came from', from],
    ], { phone: v.phone, name: v.fullName, warning: 'Nothing here is verified yet. Check it before publishing. Do not save any of it into the website files until you approve it: the code repository is public.' })
    if (!sent) return unsent()
    if (v.email && !suspect) {
      await sendConfirmation(v.email, v.fullName, 'We have your application to be listed on Healths.ng Source.', [
        'We check your details and may ask for documents.',
        'You see your listing before it is published.',
        'A listing shows only what we have actually checked.',
      ])
    }
    return NextResponse.json({ success: true })
  }

  if (kind === 'survey') {
    const parsed = surveySchema.safeParse(values)
    if (!parsed.success) return fail(parsed.error.issues[0].message)
    const v = parsed.data
    const wantsContact = v.contactMe === 'yes' || v.updates === 'yes'
    if (wantsContact && !v.email && !v.phone) return fail('Add an email or WhatsApp number so we can reach you, or untick the contact boxes.')
    // Contact details are kept only when the person asked to hear from us.
    const who = wantsContact ? { name: v.fullName, email: v.email, phone: v.phone } : { name: undefined, email: undefined, phone: undefined }
    const yes = (x?: string) => (x === 'yes' ? 'Yes' : 'No')
    const sent = await sendToTeam(`Lab needs survey: ${categoryLabel(v.category)} (${v.place})`, [
      ['Category', categoryLabel(v.category)], ['Struggled to get', v.struggle], ['How long', v.took], ['What went wrong', v.wrong],
      ['Recommends', v.recommend], ['State', v.place], ['Role', v.role], ['Name', who.name], ['Email', who.email], ['WhatsApp', who.phone],
      ['May we contact them', yes(v.contactMe)], ['Wants updates', yes(v.updates)], ['Came from', from],
    ], {
      warning: needsCloseCheck(v.struggle, v.wrong) ? 'Mentions a possibly restricted item. Do not source it.' : undefined,
      block: csvLine([today(), categoryLabel(v.category), v.struggle, v.took, v.wrong, v.recommend, v.place, v.role, who.name, who.email, who.phone, yes(v.contactMe), yes(v.updates)]),
    })
    return sent ? NextResponse.json({ success: true }) : unsent()
  }

  const parsed = reviewSchema.safeParse(values)
  if (!parsed.success) return fail(parsed.error.issues[0].message)
  const v = parsed.data
  const invite = readInvite(v.token)
  const supplier = invite && getSupplier(invite.supplier)
  if (!invite || !supplier) return fail('This review link is not valid or has expired.')
  const key = `review:${invite.supplier}:${invite.reference}`
  if (!(await once(key, 31 * 86_400))) return fail('A review has already been sent with this link.', 409)
  const quote = (s?: string) => JSON.stringify(s ?? '')
  const sent = await sendToTeam(`Source review to check: ${supplier.name} (${invite.reference})`, [
    ['Supplier', supplier.name], ['Reference', invite.reference], ['Rating', `${v.rating} of 5`], ['On time', v.onTime], ['As described', v.asDescribed], ['Comment', v.comment], ['Shown as', v.reviewer],
  ], {
    warning: 'Check this against the request before publishing. Publish honest low ratings too. Do not save the block below into the website files until you approve it: the code repository is public, so anything saved there can be read by anyone.',
    block: [`title: ${quote(invite.reference)}`, `supplier: ${quote(invite.supplier)}`, `rating: '${v.rating}'`, `onTime: ${v.onTime === 'yes'}`, `asDescribed: ${v.asDescribed === 'yes'}`, `comment: ${quote(v.comment)}`, `reviewer: ${quote(v.reviewer)}`, `date: '${today()}'`, `published: false`].join('\n'),
  })
  if (!sent) {
    await release(key)
    return unsent()
  }
  return NextResponse.json({ success: true })
}

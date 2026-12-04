import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient, databaseConfigured } from '@/lib/supabase/server'
import { resend, TEAM_EMAIL, buildBookingConfirmationEmail, escapeHtml } from '@/lib/resend/client'
import { FROM_EMAIL } from '@/lib/resend/client'
import { guard } from '@/lib/guard'
import { replyOnWhatsappUrl } from '@/lib/leads'
import { PHONE, isPastDate } from '@/lib/validate'
import { TOO_FAST, looksRandom, tooFast } from '@/lib/spam'

const SERVICES: Record<string, string> = {
  'healthcare-digital': 'Healthcare website / digital presence',
  'professional-visibility': 'Researcher / professional visibility',
  'conference-institutional': 'Conference or institutional website',
  'health-media': 'Health media and content',
  training: 'Training and capacity building',
  consulting: 'Brand and media consulting',
  general: 'General discovery call',
}

// Parts of this are emailed back to whatever address was typed in, so the
// service, date and time are limited to known shapes.
const schema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.').max(200),
  email: z.email('Please check your email address.').max(300),
  phone: z.string().trim().regex(PHONE, 'Please check your phone number.'),
  organization: z.string().max(200).optional(),
  serviceType: z.string().refine((s) => s in SERVICES),
  preferredDate: z.union([z.literal(''), z.iso.date().refine((d) => !isPastDate(d), 'Please choose a date from today onwards.')]).optional(),
  preferredTime: z.enum(['', '9am-11am', '11am-1pm', '2pm-4pm', '4pm-6pm']).optional(),
  message: z.string().max(4000).optional(),
  source: z.string().max(300).optional(),
  company_fax: z.string().max(300).optional(),
})

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'booking')
  if (refused) return refused

  try {
    const body = await request.json().catch(() => null)
    const data = schema.parse(body)
    if (data.company_fax) return NextResponse.json({ success: true })
    if (tooFast(body.elapsed)) return NextResponse.json({ error: TOO_FAST }, { status: 400 })
    const suspect = looksRandom(data.fullName, data.message)
    const service = SERVICES[data.serviceType]
    const reply = replyOnWhatsappUrl(data.phone, data.fullName, service)
    const notes = [data.message, data.source && `Came from: ${data.source}`].filter(Boolean).join('\n')

    // 1. Save to Supabase
    let saved = false
    if (databaseConfigured()) try {
      const supabase = await createServiceClient()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await (supabase.from('booking_requests') as any).insert({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        organization: data.organization ?? null,
        service_type: service,
        preferred_date: data.preferredDate || null,
        preferred_time: data.preferredTime || null,
        message: notes || null,
      })
      if (error) console.error('Supabase booking insert error:', error)
      saved = !error
    } catch (error) {
      console.error('Supabase unavailable:', error)
    }

    // 2. Notify team
    let notified = false
    try {
      const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: TEAM_EMAIL,
        subject: `${suspect ? '[Likely spam] ' : ''}New Booking Request: ${data.fullName}: ${service}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px;">
            <div style="background: #E8A020; padding: 20px; border-radius: 8px 8px 0 0;">
              <h2 style="color: white; margin: 0;">New Discovery Call Request</h2>
            </div>
            <div style="background: white; padding: 24px; border: 1px solid #e5e7eb; border-top: 0; border-radius: 0 0 8px 8px;">
              <table style="width: 100%;">
                <tr><td style="color: #6b7280; padding: 6px 0; width: 140px;">Name</td><td style="font-weight: 600;">${escapeHtml(data.fullName ?? '')}</td></tr>
                <tr><td style="color: #6b7280; padding: 6px 0;">Email</td><td><a href="mailto:${escapeHtml(data.email ?? '')}">${escapeHtml(data.email ?? '')}</a></td></tr>
                <tr><td style="color: #6b7280; padding: 6px 0;">Phone</td><td>${escapeHtml(data.phone ?? '')}</td></tr>
                ${data.organization ? `<tr><td style="color: #6b7280; padding: 6px 0;">Organization</td><td>${escapeHtml(data.organization ?? '')}</td></tr>` : ''}
                <tr><td style="color: #6b7280; padding: 6px 0;">Service</td><td><strong>${escapeHtml(service)}</strong></td></tr>
                ${data.preferredDate ? `<tr><td style="color: #6b7280; padding: 6px 0;">Preferred Date</td><td>${escapeHtml(data.preferredDate ?? '')}</td></tr>` : ''}
                ${data.preferredTime ? `<tr><td style="color: #6b7280; padding: 6px 0;">Preferred Time</td><td>${escapeHtml(data.preferredTime ?? '')}</td></tr>` : ''}
                ${notes ? `<tr><td style="color: #6b7280; padding: 6px 0;">Notes</td><td>${escapeHtml(notes ?? '')}</td></tr>` : ''}
              </table>
            ${reply ? `<p><a href="${escapeHtml(reply)}">Reply on WhatsApp now</a></p>` : ''}
            </div>
          </div>
        `,
      })
      if (error) console.error('Resend booking notification error:', error)
      notified = !error
    } catch (error) {
      console.error('Resend unavailable:', error)
    }

    // Never confirm a booking we have not received.
    if (!saved && !notified) {
      return NextResponse.json({ error: 'Failed to submit booking. Please try again.' }, { status: 502 })
    }

    // 3. Confirmation to booker. Filler text gets none: the address is probably someone else's.
    if (!suspect) try {
      await resend.emails.send(
        buildBookingConfirmationEmail(data.email, {
          fullName: data.fullName,
          serviceType: service,
          preferredDate: data.preferredDate,
          preferredTime: data.preferredTime,
        })
      )
    } catch (error) {
      console.error('Resend booking confirmation error:', error)
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Send one readable sentence, not the validator's internals.
      const message = error.issues[0]?.message ?? ''
      return NextResponse.json({ error: message.startsWith('Please') ? message : 'Please check the form and try again.' }, { status: 400 })
    }
    console.error('Booking API error:', error)
    return NextResponse.json({ error: 'Failed to submit booking. Please try again.' }, { status: 500 })
  }
}

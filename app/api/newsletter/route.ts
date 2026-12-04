import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient, databaseConfigured } from '@/lib/supabase/server'
import { resend, buildNewsletterWelcomeEmail, notifyTeam } from '@/lib/resend/client'
import { addToBrevo } from '@/lib/brevo'
import { guard } from '@/lib/guard'
import { TOO_FAST, tooFast } from '@/lib/spam'

const schema = z.object({
  email: z.email().max(300),
  fullName: z.string().max(200).optional(),
  source: z.string().max(100).optional(),
  company_fax: z.string().max(300).optional(),
  elapsed: z.number().optional(),
})

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'newsletter')
  if (refused) return refused

  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
  }
  const data = parsed.data
  if (data.company_fax) return NextResponse.json({ success: true })
  if (tooFast(data.elapsed)) return NextResponse.json({ error: TOO_FAST }, { status: 400 })

  const brevo = await addToBrevo(data.email, data.fullName)

  let saved = false
  if (databaseConfigured()) try {
    const supabase = await createServiceClient()

    const { data: existing } = await supabase
      .from('newsletter_subscribers')
      .select('status')
      .eq('email', data.email)
      .maybeSingle()
    if ((existing as { status?: string } | null)?.status === 'active') {
      return NextResponse.json({ success: true, message: 'Already subscribed' })
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from('newsletter_subscribers') as any).upsert({
      email: data.email,
      full_name: data.fullName ?? null,
      source: data.source ?? 'website',
      brevo_contact_id: brevo.id ?? null,
      status: 'active',
    }, { onConflict: 'email' })
    if (error) console.error('Supabase newsletter error:', error)
    saved = !error
  } catch (error) {
    console.error('Supabase unavailable:', error)
  }

  // With nowhere to store the address, send it to the team to add by hand.
  if (!saved && !brevo.ok) {
    const told = await notifyTeam('New newsletter subscriber (add to your list)', `Please add this address to the newsletter list: ${data.email}`)
    if (!told) return NextResponse.json({ error: 'Failed to subscribe. Please try again.' }, { status: 502 })
  }

  // The subscription stands even if the welcome email cannot be sent.
  try {
    const { error } = await resend.emails.send(buildNewsletterWelcomeEmail(data.email, data.fullName))
    if (error) console.error('Resend welcome error:', error)
  } catch (error) {
    console.error('Resend unavailable:', error)
  }

  return NextResponse.json({ success: true })
}

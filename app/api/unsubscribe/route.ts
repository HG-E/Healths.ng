import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient, databaseConfigured } from '@/lib/supabase/server'
import { notifyTeam } from '@/lib/resend/client'
import { brevoConfigured, removeFromBrevo } from '@/lib/brevo'
import { verifyUnsubscribe } from '@/lib/unsubscribe'
import { guard } from '@/lib/guard'

const schema = z.object({ email: z.string().max(300), token: z.string().max(200) })

export async function POST(request: NextRequest) {
  const refused = await guard(request, 'unsubscribe', 20)
  if (refused) return refused

  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success || !verifyUnsubscribe(parsed.data.email, parsed.data.token)) {
    return NextResponse.json({ error: 'This unsubscribe link is not valid.' }, { status: 400 })
  }
  const { email } = parsed.data

  let saved = !databaseConfigured()
  if (databaseConfigured()) {
    try {
      const supabase = await createServiceClient()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await (supabase.from('newsletter_subscribers') as any)
        .update({ status: 'unsubscribed' })
        .eq('email', email)
      if (error) console.error('Supabase unsubscribe error:', error)
      saved = !error
    } catch (error) {
      console.error('Supabase unavailable:', error)
    }
  }

  const removed = await removeFromBrevo(email)
  const hasList = databaseConfigured() || brevoConfigured()
  if (hasList && saved && removed) return NextResponse.json({ success: true })

  // No list to update automatically (or it failed): ask the team to do it.
  const told = await notifyTeam('Unsubscribe request (remove by hand)', `Please remove this address from the newsletter list: ${email}`)
  if (!told) return NextResponse.json({ error: 'We could not complete this just now.' }, { status: 502 })
  return NextResponse.json({ success: true, manual: true })
}

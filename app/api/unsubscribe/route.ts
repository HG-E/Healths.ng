import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient } from '@/lib/supabase/server'
import { removeFromBrevo } from '@/lib/brevo'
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

  let saved = false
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

  const removed = await removeFromBrevo(email)

  if (!saved || !removed) {
    return NextResponse.json({ error: 'We could not complete this just now.' }, { status: 502 })
  }
  return NextResponse.json({ success: true })
}

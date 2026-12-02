import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { guard } from '@/lib/guard'
import { checkTeamKey, createInvite, teamKeyEnabled } from '@/lib/source/token'
import { getSupplier } from '@/lib/source/data'
import { SITE } from '@/lib/site'

// Lets the team create a review link for a buyer. Needs SOURCE_TEAM_KEY.

const schema = z.object({
  key: z.string().max(200),
  supplier: z.string().max(100),
  reference: z.string().trim().toUpperCase().regex(/^HNGS-[A-Z0-9]{6}$/, 'The reference looks like HNGS-ABC234.'),
})

export async function POST(request: NextRequest) {
  if (!teamKeyEnabled()) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const refused = await guard(request, 'invite', 10)
  if (refused) return refused

  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid request.' }, { status: 400 })
  const { key, supplier, reference } = parsed.data
  if (!checkTeamKey(key)) return NextResponse.json({ error: 'That team key is not correct.' }, { status: 401 })
  if (!getSupplier(supplier)) return NextResponse.json({ error: 'That supplier is not published.' }, { status: 400 })

  // The token sits after "#", which browsers do not send to servers or in referrers.
  return NextResponse.json({ url: `${SITE.url}/source/review#${createInvite(supplier, reference)}` })
}

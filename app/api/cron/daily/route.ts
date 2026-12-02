import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient, databaseConfigured } from '@/lib/supabase/server'
import { escapeHtml, FROM_EMAIL, resend, TEAM_EMAIL } from '@/lib/resend/client'
import { replyOnWhatsappUrl } from '@/lib/leads'

// Runs once a day (see vercel.json). Tells the team about requests still waiting
// for a reply, and raises the alarm if the database cannot be reached.

export const dynamic = 'force-dynamic'

interface Lead {
  full_name: string
  email: string
  phone: string | null
  service: string | null
  created_at: string
}

async function waitingLeads(): Promise<{ leads: Lead[]; total: number } | { problem: string }> {
  try {
    const db = await createServiceClient()
    const [contacts, bookings] = await Promise.all([
      db.from('contact_submissions').select('full_name,email,phone,service:service_interest,created_at', { count: 'exact' }).eq('status', 'new').order('created_at', { ascending: false }).limit(25),
      db.from('booking_requests').select('full_name,email,phone,service:service_type,created_at', { count: 'exact' }).eq('status', 'pending').order('created_at', { ascending: false }).limit(25),
    ])
    const error = contacts.error ?? bookings.error
    if (error) return { problem: error.message }
    return {
      leads: [...((contacts.data ?? []) as unknown as Lead[]), ...((bookings.data ?? []) as unknown as Lead[])],
      total: (contacts.count ?? 0) + (bookings.count ?? 0),
    }
  } catch (error) {
    return { problem: error instanceof Error ? error.message : 'unknown error' }
  }
}

function row(lead: Lead) {
  const whatsapp = lead.phone && replyOnWhatsappUrl(lead.phone, lead.full_name, lead.service ?? 'your enquiry')
  const contact = [
    lead.email && `<a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a>`,
    whatsapp ? `<a href="${escapeHtml(whatsapp)}">Reply on WhatsApp</a>` : lead.phone && escapeHtml(lead.phone),
  ].filter(Boolean).join(' · ')
  return `<li style="margin-bottom:10px"><b>${escapeHtml(lead.full_name)}</b>: ${escapeHtml(lead.service ?? 'enquiry')} (${escapeHtml(lead.created_at.slice(0, 10))})<br>${contact}</li>`
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  // Nothing to report on, and nothing wrong, when no database is in use.
  if (!databaseConfigured()) return NextResponse.json({ database: 'not configured' })

  const result = await waitingLeads()
  if ('leads' in result && result.total === 0) return NextResponse.json({ waiting: 0 })

  const email =
    'problem' in result
      ? {
          subject: 'ACTION NEEDED: Healths.ng cannot reach its database',
          html: `<p>Form submissions are not being saved. Check the Supabase project and the Vercel settings.</p><p>Error: ${escapeHtml(result.problem)}</p>`,
        }
      : {
          subject: `${result.total} request(s) waiting for a reply`,
          html: `<p>These are still marked new or pending. Reply, then change the status in Supabase.</p><ul>${result.leads.map(row).join('')}</ul>`,
        }

  const { error } = await resend.emails.send({ from: FROM_EMAIL, to: TEAM_EMAIL, ...email })
  if (error) {
    console.error('Daily report email failed:', error)
    return NextResponse.json({ error: 'Could not send the report' }, { status: 502 })
  }
  return NextResponse.json('problem' in result ? { databaseDown: true } : { waiting: result.total })
}

import { escapeHtml, FROM_EMAIL, resend, TEAM_EMAIL } from '@/lib/resend/client'
import { followUpLink, replyOnWhatsappUrl, safeFirstName } from '@/lib/leads'
import { csvLine } from './csv'

export { csvLine }

export type Row = [label: string, value: string | undefined]

const table = (rows: Row[]) =>
  `<table style="border-collapse:collapse;width:100%">${rows
    .filter(([, v]) => v)
    .map(([label, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v!)}</td></tr>`)
    .join('')}</table>`

export async function sendToTeam(subject: string, rows: Row[], extra: { phone?: string; name?: string; warning?: string; block?: string } = {}) {
  const whatsapp = extra.phone && replyOnWhatsappUrl(extra.phone, extra.name ?? 'there', subject)
  const html = `<div style="font-family:Arial,sans-serif;max-width:640px">
    ${extra.warning ? `<p style="background:#fff4e5;border-left:4px solid #E8A020;padding:12px"><b>${escapeHtml(extra.warning)}</b></p>` : ''}
    ${table(rows)}
    ${whatsapp ? `<p><a href="${escapeHtml(whatsapp)}">Reply on WhatsApp</a></p>` : ''}
    ${extra.block ? `<pre style="background:#f1f3f4;padding:12px;white-space:pre-wrap;word-break:break-word">${escapeHtml(extra.block)}</pre>` : ''}
  </div>`
  try {
    const { error } = await resend.emails.send({ from: FROM_EMAIL, to: TEAM_EMAIL, subject: subject.replace(/\s+/g, ' ').slice(0, 180), html })
    if (error) console.error('Source team email error:', error)
    return !error
  } catch (error) {
    console.error('Resend unavailable:', error)
    return false
  }
}

/** Confirmation to the sender. It repeats nothing they typed except a safe first name. */
export async function sendConfirmation(to: string, name: string, intro: string, steps: string[], subject = 'We received your request | Healths.ng Source') {
  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;line-height:1.6">
        <p>Hello ${escapeHtml(safeFirstName(name))},</p><p>${escapeHtml(intro)}</p>
        <ol>${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
        <p><a href="${followUpLink()}">Message us on WhatsApp</a></p>
        <p style="color:#6b7280;font-size:13px">If you did not send this, you can ignore this email.</p></div>`,
    })
    if (error) console.error('Source confirmation error:', error)
  } catch (error) {
    console.error('Resend unavailable:', error)
  }
}

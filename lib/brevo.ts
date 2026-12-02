// Newsletter list at Brevo. Skipped when no API key is configured.

const API = process.env.BREVO_BASE_URL || 'https://api.brevo.com'

export const brevoConfigured = () => !!(process.env.BREVO_API_KEY && process.env.BREVO_LIST_ID)

const headers = () => ({ 'api-key': process.env.BREVO_API_KEY!, 'Content-Type': 'application/json' })

export async function addToBrevo(email: string, name?: string): Promise<{ ok: boolean; id?: string }> {
  if (!brevoConfigured()) return { ok: false }
  try {
    const [first, ...rest] = name?.split(' ') ?? []
    const res = await fetch(`${API}/v3/contacts`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({
        email,
        attributes: name ? { FIRSTNAME: first, LASTNAME: rest.join(' ') } : {},
        listIds: [parseInt(process.env.BREVO_LIST_ID!, 10)],
        updateEnabled: true,
        emailBlacklisted: false,
      }),
    })
    if (!res.ok) {
      console.error('Brevo API error:', await res.text())
      return { ok: false }
    }
    // Updating an existing contact returns 204 with no body.
    const data = res.status === 204 ? null : await res.json()
    return { ok: true, id: data?.id?.toString() }
  } catch (error) {
    console.error('Brevo unavailable:', error)
    return { ok: false }
  }
}

export async function removeFromBrevo(email: string): Promise<boolean> {
  if (!brevoConfigured()) return true
  try {
    const res = await fetch(`${API}/v3/contacts/${encodeURIComponent(email)}`, {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify({ emailBlacklisted: true }),
    })
    return res.ok || res.status === 404
  } catch (error) {
    console.error('Brevo unavailable:', error)
    return false
  }
}

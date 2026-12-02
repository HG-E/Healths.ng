'use client'

import { useState } from 'react'
import { BUTTON } from '@/components/site/ui'
import { FIELD } from '@/components/site/fields'
import { cn } from '@/lib/utils'

export function InviteTool({ suppliers }: { suppliers: { slug: string; name: string }[] }) {
  const [result, setResult] = useState<{ url?: string; error?: string }>({})
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setCopied(false)
    try {
      const res = await fetch('/api/source/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const body = await res.json().catch(() => null)
      setResult(res.ok ? { url: body.url } : { error: body?.error ?? 'That did not work.' })
    } catch {
      setResult({ error: 'Check your connection and try again.' })
    }
    setBusy(false)
  }

  const share = result.url && `https://wa.me/?text=${encodeURIComponent(`Hello, how did your Healths.ng Source request go? Your review link (valid for 30 days): ${result.url}`)}`

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border bg-white p-6">
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Team key
        <input name="key" type="password" required autoComplete="current-password" className={FIELD} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Supplier the buyer used
        <select name="supplier" required defaultValue="" className={FIELD}>
          <option value="" disabled>Choose one</option>
          {suppliers.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Request reference
        <input name="reference" required placeholder="HNGS-ABC234" maxLength={11} autoCapitalize="characters" className={FIELD} />
      </label>
      <button type="submit" disabled={busy} className={cn(BUTTON.primary, 'disabled:opacity-60')}>{busy ? 'Creating...' : 'Create review link'}</button>
      {result.error && <p role="alert" className="text-sm text-red-700">{result.error}</p>}
      {share && (
        <div role="status" className="flex flex-col gap-3 rounded-xl bg-brand-teal-50 p-4">
          <span className="break-all text-sm">{result.url}</span>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={BUTTON.outline} onClick={() => navigator.clipboard.writeText(result.url!).then(() => setCopied(true), () => {})}>{copied ? 'Copied' : 'Copy link'}</button>
            <a href={share} target="_blank" rel="noopener noreferrer" className={BUTTON.primary}>Share on WhatsApp</a>
          </div>
        </div>
      )}
    </form>
  )
}

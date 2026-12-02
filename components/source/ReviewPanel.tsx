'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { SourceForm } from './SourceForm'

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

let captured = ''
const readToken = () => {
  const hash = window.location.hash.slice(1)
  if (hash) captured = hash
  return captured
}

/** The invitation token arrives after "#", so it is never sent in a page request. */
export function ReviewPanel() {
  const token = useSyncExternalStore(subscribe, readToken, () => null)

  // Once read, remove it so it is not left in history, screenshots or page analytics.
  useEffect(() => {
    if (token && window.location.hash) window.history.replaceState(window.history.state, '', window.location.pathname)
  }, [token])

  if (token === null) return <p className="text-center text-brand-slate">Loading...</p>
  if (!token) {
    return (
      <p className="rounded-2xl border p-6 leading-relaxed">
        Reviews are by invitation. After we help with a request, we send the buyer a personal link. If yours did not work, ask us for a new one.
      </p>
    )
  }
  return (
    <SourceForm
      key={token}
      kind="review"
      title="How did it go?"
      hidden={{ token }}
      submitLabel="Send review"
      successTitle="Thank you."
      successMessage="We check each review against the request before publishing it."
      privacyNote="Do not include names of patients or staff."
      fields={[
        { name: 'rating', label: 'Overall rating, from 1 (poor) to 5 (excellent)', type: 'radio', options: ['1', '2', '3', '4', '5'] },
        { name: 'onTime', label: 'Was it on time?', type: 'radio', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
        { name: 'asDescribed', label: 'Was it as described?', type: 'radio', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
        { name: 'comment', label: 'What happened?', type: 'textarea', optional: true, maxLength: 800 },
        { name: 'reviewer', label: 'How should we describe you?', optional: true, maxLength: 80, hint: 'For example: Laboratory scientist, Enugu' },
        { name: 'consent', label: 'Healths.ng may publish this review with the description above.', type: 'check' },
      ]}
    />
  )
}

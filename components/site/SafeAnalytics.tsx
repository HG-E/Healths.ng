'use client'

import { Analytics } from '@vercel/analytics/react'
import { withoutPrivateQuery } from '@/lib/privateUrl'

// Page views are measured without anything personal from the address.
export function SafeAnalytics() {
  return <Analytics beforeSend={(event) => ({ ...event, url: withoutPrivateQuery(event.url) })} />
}

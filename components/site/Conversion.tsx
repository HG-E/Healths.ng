'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { MessageCircle } from 'lucide-react'
import { rememberSource, track } from '@/lib/track'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const TOPICS: [prefix: string, message: string][] = [
  ['/source', 'Hello Healths.ng, I need help with something for my laboratory.'],
  ['/services', 'Hello Healths.ng, I would like to ask about your services.'],
  ['/training', 'Hello Healths.ng, I would like to ask about training.'],
  ['/success-stories', 'Hello Healths.ng, I saw your work and would like to discuss a project.'],
  ['/for-professionals', 'Hello Healths.ng, I would like to be more visible as a health professional.'],
  ['/spotlights', 'Hello Healths.ng, I would like to ask about a Spotlight.'],
]

// Measures contact clicks on every page and keeps WhatsApp one click away on desktop.
// (Phones and tablets have it in the app bar.)
export function Conversion() {
  const pathname = usePathname()

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') navigator.serviceWorker?.register('/sw.js').catch(() => {})
    rememberSource()
    function onClick(event: MouseEvent) {
      const link = (event.target as HTMLElement).closest?.('a')
      if (!link) return
      const href = link.getAttribute('href') ?? ''
      const page = window.location.pathname
      if (href.startsWith('https://wa.me/') && !href.startsWith('https://wa.me/?')) track('whatsapp_click', { page })
      else if (href.startsWith('tel:')) track('phone_click', { page })
      else if (href.startsWith('mailto:')) track('email_click', { page })
      else if (href === '/free-review') track('review_cta_click', { page })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Not on the focused review form, the unsubscribe page, or the home page.
  if (['/', '/free-review', '/unsubscribe', '/source/review', '/source/team'].includes(pathname)) return null

  const message = TOPICS.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? 'Hello Healths.ng, I have a question.'

  return (
    <aside aria-label="Contact">
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className={cn(
          'fixed bottom-4 right-4 z-30 hidden h-14 lg:flex items-center gap-2 rounded-full bg-brand-teal px-4 font-bold text-white shadow-lg hover:bg-brand-teal-dark'
        )}
      >
        <MessageCircle size={24} aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp us</span>
      </a>
    </aside>
  )
}

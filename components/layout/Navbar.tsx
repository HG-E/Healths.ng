'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/site'
import { BUTTON, TEXT_LINK, WRAP } from '@/components/site/ui'
import { appBarFor, isActive } from './nav-data'

const navLinks = [
  { href: '/articles', label: 'Articles' },
  { href: '/source', label: 'Source' },
  { href: '/spotlights', label: 'Spotlights' },
  { href: '/for-professionals', label: 'For Professionals' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
]

/**
 * Desktop: logo, menu and button in one row.
 * Phones and tablets: an app bar (logo at home, back and title elsewhere); the menu is the TabBar.
 */
export function Navbar() {
  const pathname = usePathname()
  // The free review page is a focused conversion page: no navigation.
  const focused = pathname === '/free-review'
  const page = focused ? null : appBarFor(pathname)

  // Frosted glass where the browser supports it; solid if it cannot, or if the
  // reader asks for less transparency.
  return (
    <header className="sticky top-0 z-40 border-b border-brand-teal/10 bg-white pt-[env(safe-area-inset-top)] shadow-[0_4px_20px_rgba(26,26,46,0.05)] backdrop-blur-lg backdrop-saturate-150 supports-[backdrop-filter]:bg-white/75 [&_a]:-scroll-mt-30 [@media(prefers-reduced-transparency:reduce)]:!bg-white">
      <div className={cn(WRAP, 'flex h-14 items-center justify-between gap-3 lg:h-[72px]')}>
        {page && (
          <div className="flex min-w-0 items-center gap-1 lg:hidden">
            <Link href={page.back} aria-label="Back" className="-ml-2.5 flex size-11 shrink-0 items-center justify-center rounded-full active:bg-brand-teal-50">
              <ArrowLeft size={22} aria-hidden="true" />
            </Link>
            <span className="truncate font-display text-lg font-extrabold">{page.title}</span>
          </div>
        )}
        <Link
          href="/"
          className={cn(
            'items-center gap-2 font-display text-[21px] font-extrabold text-brand-charcoal lg:flex lg:gap-2.5 lg:text-[22px]',
            page ? 'hidden' : 'flex'
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="" width={34} height={34} className="h-auto" />
          <span>
            Healths<span className="text-brand-teal">.ng</span>
          </span>
        </Link>

        {focused ? (
          <span className="text-right text-sm text-brand-slate sm:text-[15px]">
            <span className="hidden sm:inline">Questions? </span>
            <a
              href={whatsappLink('Hello Healths.ng, I have a question about the free Digital Presence Review.')}
              target="_blank"
              rel="noopener noreferrer"
              className={TEXT_LINK}
            >
              Chat on WhatsApp
            </a>
          </span>
        ) : (
          <>
            <nav aria-label="Primary" className="hidden h-full gap-7 whitespace-nowrap text-[15px] font-medium lg:flex">
              {navLinks.map(({ href, label }) => {
                const active = isActive(pathname, href)
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center border-y-[3px] border-t-transparent transition-colors hover:text-brand-teal focus-visible:-outline-offset-4',
                      active ? 'border-b-brand-teal text-brand-teal-dark' : 'border-b-transparent'
                    )}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
            <Link href="/get-featured" className={cn(BUTTON.gold, 'hidden min-h-11 px-5 py-2.5 text-[15px] lg:inline-flex')}>
              Get Featured
            </Link>
            <a
              href={whatsappLink('Hello Healths.ng, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-teal text-white lg:hidden"
            >
              <MessageCircle size={21} aria-hidden="true" />
            </a>
          </>
        )}
      </div>
    </header>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/site'
import { BUTTON, TEXT_LINK, WRAP } from '@/components/site/ui'

const navLinks = [
  { href: '/articles', label: 'Articles' },
  { href: '/spotlights', label: 'Spotlights' },
  { href: '/for-professionals', label: 'For Professionals' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const pathname = usePathname()
  // The free review page is a focused conversion page: no navigation.
  const focused = pathname === '/free-review'

  return (
    <header className="border-b bg-white">
      <div className={cn(WRAP, 'flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4')}>
        <Link href="/" className="flex items-center gap-2.5 font-display text-[22px] font-extrabold text-brand-charcoal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="" width={34} height={34} className="h-auto" />
          <span>
            Healths<span className="text-brand-teal">.ng</span>
          </span>
        </Link>

        {focused ? (
          <span className="text-[15px] text-brand-slate">
            Questions?{' '}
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
            <nav
              aria-label="Primary"
              className="order-3 flex w-full gap-6 overflow-x-auto whitespace-nowrap pb-1 pt-1 text-[15px] font-medium lg:order-none lg:w-auto lg:gap-7"
            >
              {navLinks.map(({ href, label }) => {
                const active = pathname === href || pathname.startsWith(`${href}/`)
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'border-b-[3px] pb-1 hover:text-brand-teal',
                      active ? 'border-brand-teal' : 'border-transparent'
                    )}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
            <Link href="/get-featured" className={cn(BUTTON.gold, 'min-h-11 px-5 py-2.5 text-[15px]')}>
              Get Featured
            </Link>
          </>
        )}
      </div>
    </header>
  )
}

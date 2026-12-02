'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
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

/** True while the reader is scrolling down the page, past the top of it. */
function useScrollingDown() {
  const [down, setDown] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0)
      // Ignore tiny movements so the menu does not flicker.
      if (y > 120 && Math.abs(y - last) < 8) return
      setDown(y > 120 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return [down, setDown] as const
}

export function Navbar() {
  const pathname = usePathname()
  // The free review page is a focused conversion page: no navigation.
  const focused = pathname === '/free-review'
  // Below the lg breakpoint the menu row tucks away to leave more room to read.
  const [menuHidden, setMenuHidden] = useScrollingDown()

  // Frosted glass where the browser supports it; solid if it cannot, or if the
  // reader asks for less transparency.
  return (
    <header
      className={cn(
        'transition-[margin] duration-200',
        // Stops the page scrolling when a header link takes keyboard focus.
        '[&_a]:-scroll-mt-30',
        // The margin replaces the menu's height, so the page below never jumps.
        menuHidden && !focused && 'max-lg:mb-11',
        'sticky top-0 z-40 border-b border-brand-teal/10 bg-white shadow-[0_4px_20px_rgba(26,26,46,0.05)] backdrop-blur-lg backdrop-saturate-150 supports-[backdrop-filter]:bg-white/75 [@media(prefers-reduced-transparency:reduce)]:!bg-white'
      )}
    >
      <div className={cn(WRAP, 'flex flex-wrap items-center justify-between gap-x-4 lg:flex-nowrap')}>
        <Link href="/" className="flex h-16 items-center gap-2 font-display text-[19px] font-extrabold text-brand-charcoal min-[360px]:gap-2.5 min-[360px]:text-[22px] lg:h-[72px]">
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
            <nav
              aria-label="Primary"
              // Keyboard users tabbing into a tucked-away menu bring it back.
              onFocus={() => setMenuHidden(false)}
              className={cn(
                'transition-[height] duration-200',
                menuHidden && 'max-lg:h-0',
                'order-3 flex h-11 w-full gap-6 overflow-x-auto overflow-y-hidden whitespace-nowrap pr-6 text-[15px] font-medium [mask-image:linear-gradient(to_right,black_calc(100%-28px),transparent)] [scrollbar-width:none] lg:order-none lg:h-[72px] lg:w-auto lg:gap-7 lg:pr-0 lg:[mask-image:none]'
              )}
            >
              {navLinks.map(({ href, label }) => {
                const active = pathname === href || pathname.startsWith(`${href}/`)
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex shrink-0 items-center border-y-[3px] border-t-transparent transition-colors hover:text-brand-teal focus-visible:-outline-offset-4',
                      active ? 'border-b-brand-teal text-brand-teal-dark' : 'border-b-transparent'
                    )}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
            <Link href="/get-featured" className={cn(BUTTON.gold, 'min-h-11 px-3.5 py-2.5 text-sm min-[360px]:px-5 min-[360px]:text-[15px]')}>
              Get Featured
            </Link>
          </>
        )}
      </div>
    </header>
  )
}

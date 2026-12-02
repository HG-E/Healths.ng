'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { BookOpen, Briefcase, ClipboardCheck, GraduationCap, Home, Info, Landmark, LayoutGrid, Mail, MessageCircle, Search, Star, Store, Stethoscope, UserPlus, X } from 'lucide-react'
import { BUTTON } from '@/components/site/ui'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { isActive } from './nav-data'

const more = [
  { href: '/articles', label: 'Articles', icon: BookOpen },
  { href: '/spotlights', label: 'Spotlights', icon: Star },
  { href: '/for-professionals', label: 'For Professionals', icon: Stethoscope },
  { href: '/training', label: 'Training', icon: GraduationCap },
  { href: '/success-stories', label: 'Our Work', icon: Landmark },
  { href: '/about', label: 'About', icon: Info },
  { href: '/contact', label: 'Contact', icon: Mail },
  { href: '/source/survey', label: 'Lab survey', icon: ClipboardCheck },
  { href: '/source/list-your-business', label: 'List business', icon: Store },
]

const tab = 'flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-bold'

function Tab({ href, label, icon: Icon, active }: { href: string; label: string; icon: typeof Home; active: boolean }) {
  return (
    <Link href={href} aria-current={active ? 'page' : undefined} className={cn(tab, active ? 'text-brand-teal-dark' : 'text-brand-slate')}>
      <span className={cn('flex h-7 w-12 items-center justify-center rounded-full transition-colors', active && 'bg-brand-teal-50')}>
        <Icon size={21} aria-hidden="true" />
      </span>
      {label}
    </Link>
  )
}

/** App-style navigation along the bottom of phones and tablets. */
export function TabBar() {
  const pathname = usePathname()
  const sheet = useRef<HTMLDialogElement>(null)
  const close = () => sheet.current?.close()

  // A sheet left open while the window grows to desktop size would block the page.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onChange = () => desktop.matches && sheet.current?.close()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  // The free review page is a focused conversion page: no navigation.
  if (pathname === '/free-review') return null

  const moreActive = more.some(({ href }) => !href.startsWith('/source') && isActive(pathname, href)) || isActive(pathname, '/get-featured')

  return (
    <>
      <nav
        data-tabbar
        aria-label="App"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-teal/10 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(26,26,46,0.08)] backdrop-blur-lg supports-[backdrop-filter]:bg-white/85 lg:hidden [&_a]:-scroll-mb-24 [&_button]:-scroll-mb-24 [@media(prefers-reduced-transparency:reduce)]:!bg-white"
      >
        <div className="mx-auto grid max-w-[560px] grid-cols-5">
          <Tab href="/" label="Home" icon={Home} active={isActive(pathname, '/')} />
          <Tab href="/source" label="Source" icon={Search} active={isActive(pathname, '/source')} />
          <Link href="/free-review" className={cn(tab, 'justify-end pb-[9px] text-brand-charcoal')}>
            <span className="-mt-5 flex size-12 items-center justify-center rounded-full bg-brand-gold shadow-[0_6px_16px_rgba(232,160,32,0.45)] ring-4 ring-white">
              <ClipboardCheck size={23} aria-hidden="true" />
            </span>
            Free review
          </Link>
          <Tab href="/services" label="Services" icon={Briefcase} active={isActive(pathname, '/services')} />
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => sheet.current?.showModal()}
            className={cn(tab, 'cursor-pointer', moreActive ? 'text-brand-teal-dark' : 'text-brand-slate')}
          >
            <span className={cn('flex h-7 w-12 items-center justify-center rounded-full', moreActive && 'bg-brand-teal-50')}>
              <LayoutGrid size={21} aria-hidden="true" />
            </span>
            More
          </button>
        </div>
      </nav>

      <dialog
        ref={sheet}
        aria-label="More pages"
        // A tap on the dimmed area outside the sheet closes it.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="sheet fixed inset-x-0 bottom-0 top-auto m-0 mx-auto max-h-[85dvh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl bg-white p-0 text-brand-charcoal backdrop:bg-brand-charcoal/50"
      >
        <div className="flex flex-col gap-4 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3">
          <span aria-hidden="true" className="mx-auto h-1.5 w-11 rounded-full bg-brand-field" />
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold">More</h2>
            <button type="button" onClick={close} aria-label="Close" className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-brand-warm-gray">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <ul className="grid grid-cols-3 gap-2.5">
            {more.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={isActive(pathname, href) ? 'page' : undefined}
                  className="flex h-full min-h-[92px] flex-col items-center justify-center gap-2 rounded-2xl border p-2 text-center text-[13px] font-bold leading-tight aria-[current=page]:border-brand-teal aria-[current=page]:bg-brand-teal-50"
                >
                  <Icon size={24} className="text-brand-teal" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-2">
          <Link href="/get-featured" onClick={close} className={cn(BUTTON.gold, 'gap-1.5 px-2')}>
            <UserPlus size={20} aria-hidden="true" />
            Get Featured
          </Link>
          <a href={whatsappLink('Hello Healths.ng, I have a question.')} target="_blank" rel="noopener noreferrer" className={cn(BUTTON.primary, 'gap-1.5 px-2')}>
            <MessageCircle size={20} aria-hidden="true" />
            WhatsApp
          </a>
          </div>
          <p className="flex justify-center gap-6 text-sm text-brand-slate">
            <Link href="/privacy-policy" onClick={close} className="py-2 underline underline-offset-2">Privacy</Link>
            <Link href="/terms" onClick={close} className="py-2 underline underline-offset-2">Terms</Link>
          </p>
        </div>
      </dialog>
    </>
  )
}

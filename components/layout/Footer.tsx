import Link from 'next/link'
import { ArrowUp, Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { SITE, whatsappLink } from '@/lib/site'
import { BUTTON, Wrap } from '@/components/site/ui'
import { cn } from '@/lib/utils'

const columns = [
  {
    title: 'Read',
    links: [
      { href: '/articles', label: 'Articles' },
      { href: '/spotlights', label: 'Spotlights' },
      { href: '/#newsletter', label: 'Newsletter' },
    ],
  },
  {
    title: 'Work with us',
    links: [
      { href: '/source', label: 'Source: lab help' },
      { href: '/source/list-your-business', label: 'List your business' },
      { href: '/services', label: 'Services' },
      { href: '/services#plans', label: 'Pricing' },
      { href: '/training', label: 'Training' },
      { href: '/success-stories', label: 'Our Work' },
      { href: '/free-review', label: 'Free review' },
    ],
  },
  {
    title: 'Trust',
    links: [
      { href: '/about', label: 'About and Team' },
      { href: '/about#reviewers', label: 'Reviewers' },
      { href: '/about#editorial-policy', label: 'Editorial policy' },
      { href: '/privacy-policy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '/contact', label: 'Contact' },
      { href: '/contact#booking', label: 'Book a call' },
      { href: '/get-featured', label: 'Get featured' },
    ],
  },
]

const contacts = [
  { label: 'WhatsApp', href: whatsappLink('Hello Healths.ng, I have a question.'), icon: MessageCircle },
  { label: 'Call', href: `tel:+${SITE.whatsappNumber}`, icon: Phone },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: Mail },
]

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-[#d4d4e0]">
      <Wrap className="flex flex-col gap-10 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-12 md:pt-16 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-4 leading-relaxed">
            <span className="font-display text-2xl font-extrabold text-white">Healths.ng</span>
            <p className="max-w-sm">Health information and visible health professionals, from Nigeria.</p>
            <ul className="grid max-w-sm grid-cols-3 gap-2.5">
              {contacts.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-white/10 text-sm font-bold text-white hover:bg-white/15"
                  >
                    <Icon size={21} className="text-brand-gold" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm">
              {SITE.phoneDisplay} · {SITE.email}
              <br />
              We reply within 24 business hours.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-[15px] md:grid-cols-4">
            {columns.map(({ title, links }) => (
              <nav key={title} aria-label={title} className="flex flex-col">
                <h2 className="pb-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">{title}</h2>
                {links.map(({ href, label }) => (
                  <Link key={href} href={href} className="py-2 hover:text-white hover:underline">
                    {label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-white/15 p-5 text-sm leading-relaxed sm:flex-row sm:items-center">
          <ShieldCheck size={26} className="shrink-0 text-brand-green-light" aria-hidden="true" />
          <p className="flex-1">
            Health content is for information and does not replace advice from a licensed professional. In an emergency, go to the nearest health facility.
          </p>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/15 pt-5 text-[13px] leading-relaxed sm:flex-row sm:items-center">
          <p>{SITE.name} · CAC RC {SITE.cac} · © {new Date().getFullYear()}</p>
          <a href="#main-content" className={cn(BUTTON.outlineWhite, 'min-h-11 gap-2 border border-white/30 px-4 py-2 text-[13px]')}>
            <ArrowUp size={16} aria-hidden="true" />
            Back to top
          </a>
        </div>
      </Wrap>
    </footer>
  )
}

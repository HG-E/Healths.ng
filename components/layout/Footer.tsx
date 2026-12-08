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
      { href: '/contact', label: 'Contact' },
      { href: '/contact#booking', label: 'Book a call' },
      { href: '/get-featured', label: 'Get featured' },
    ],
  },
  {
    title: 'Work with us',
    links: [
      { href: '/source', label: 'Lab sourcing' },
      { href: '/source/list-your-business', label: 'List business' },
      { href: '/services', label: 'Services' },
      { href: '/services#plans', label: 'Pricing' },
      { href: '/training', label: 'Training' },
      { href: '/success-stories', label: 'Our Work' },
    ],
  },
  {
    title: 'Trust',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/about#reviewers', label: 'Reviewers' },
      { href: '/about#editorial-policy', label: 'Editorial policy' },
      { href: '/privacy-policy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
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
      <Wrap className="flex flex-col gap-6 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-9 md:gap-10 md:pt-16 lg:pb-16">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-10">
          <div className="flex flex-col gap-4 leading-relaxed">
            <span className="font-display text-2xl font-extrabold text-white">Healths.ng</span>
            <p className="max-w-sm font-display text-lg font-bold text-white">{SITE.tagline}</p>
            <p className="max-w-sm">Health information from Nigeria, and help for health professionals to be found.</p>
            <ul className="grid max-w-sm grid-cols-[1.25fr_1fr_1fr] gap-2">
              {contacts.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-white/10 px-2 text-[13px] font-bold text-white transition-[background-color,scale] hover:bg-white/15 active:scale-[0.97]"
                  >
                    <Icon size={18} className="text-brand-gold" aria-hidden="true" />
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
          <div className="grid grid-cols-3 gap-x-3 text-[13px] leading-snug md:gap-x-6 md:text-[15px]">
            {columns.map(({ title, links }) => (
              <nav key={title} aria-label={title} className="flex min-w-0 flex-col">
                <h2 className="flex min-h-8 items-start text-[11px] font-bold uppercase tracking-[0.08em] text-brand-gold md:text-xs md:tracking-[0.12em]">{title}</h2>
                {links.map(({ href, label }) => (
                  <Link key={href} href={href} className="flex min-h-8 items-center py-1 hover:text-white hover:underline">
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

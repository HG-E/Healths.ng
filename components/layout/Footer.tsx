import Link from 'next/link'
import { SITE, whatsappLink } from '@/lib/site'
import { Wrap } from '@/components/site/ui'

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
      { href: '/services', label: 'Services' },
      { href: '/services#plans', label: 'Pricing' },
      { href: '/training', label: 'Training' },
      { href: '/success-stories', label: 'Our Work' },
      { href: '/contact', label: 'Contact' },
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
]

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-[#d4d4e0]">
      <Wrap className="flex flex-col gap-10 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-16 lg:pb-24">
        <div className="grid gap-8 text-[15px] sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-3 leading-relaxed sm:col-span-3 lg:col-span-1">
            <span className="font-display text-[22px] font-extrabold text-white">Healths.ng</span>
            <p className="max-w-sm">Health information and visible health professionals, from Nigeria.</p>
            <p>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              <br />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {SITE.phoneDisplay} (phone and WhatsApp)
              </a>
              <br />
              We reply within 24 business hours.
            </p>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="flex flex-col gap-1">
              <span className="font-bold text-white">{title}</span>
              {links.map(({ href, label }) => (
                <Link key={href} href={href} className="py-1 underline underline-offset-2 hover:text-white">
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <p className="border-t border-white/15 pt-5 text-[13px] leading-relaxed">
          {SITE.name} · CAC RC {SITE.cac} · © {new Date().getFullYear()}. Health content is for information and does
          not replace advice from a licensed professional.
        </p>
      </Wrap>
    </footer>
  )
}

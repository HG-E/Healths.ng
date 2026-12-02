import type { Metadata } from 'next'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import Link from 'next/link'
import { BookingForm } from '@/components/site/BookingForm'
import { LeadForm } from '@/components/site/LeadForm'
import { Eyebrow, H2, TEXT_LINK, Wrap } from '@/components/site/ui'
import { SITE, whatsappLink } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description: 'Talk to a real person at Healths.ng about an article, a Spotlight, training or a project. We reply within 24 business hours.',
  path: '/contact',
})

const tel = `+${SITE.whatsappNumber}`

const channels = [
  { icon: MessageCircle, title: 'WhatsApp', body: `Fastest for quick questions. ${SITE.phoneDisplay}`, action: 'Open WhatsApp', href: whatsappLink('Hello Healths.ng, I have a question.') },
  { icon: Mail, title: 'Email', body: SITE.email, action: 'Send an email', href: `mailto:${SITE.email}` },
  { icon: Phone, title: 'Phone', body: SITE.phoneDisplay, action: 'Call us', href: `tel:${tel}` },
]

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-off-white">
        <Wrap className="grid items-start gap-10 py-10 md:py-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="font-display text-[32px] font-extrabold leading-[1.12] md:text-[46px]">Talk to a real person.</h1>
            <p className="text-[17px] leading-relaxed text-brand-slate md:text-[19px]">
              Questions about an article, a Spotlight, training or a project? Write to us. We reply within 24 business hours.
            </p>
            {channels.map(({ icon: Icon, title, body, action, href }) => (
              <div key={title} className="flex flex-col gap-1 rounded-xl border bg-white p-5">
                <b className="flex items-center gap-2.5 font-display text-lg">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-brand-teal-50">
                    <Icon size={18} className="text-brand-teal" aria-hidden="true" />
                  </span>
                  {title}
                </b>
                <span className="break-words text-[15px] leading-normal text-brand-slate">{body}</span>
                <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className={`${TEXT_LINK} self-start pt-1`}>
                  {action}
                </a>
              </div>
            ))}
            <p className="rounded-xl bg-brand-teal-50 p-5 text-[15px] leading-relaxed text-brand-slate">
              <b className="text-brand-teal-dark">Running a healthcare organisation?</b> The fastest start is our{' '}
              <Link href="/free-review" className={TEXT_LINK}>free Digital Presence Review</Link>.
            </p>
            <Scene person="nurse" icons={[MessageCircle, Mail]} says="Hello! How can we help?" className="hidden lg:block" />
            <p className="text-sm text-brand-slate">{SITE.name} · CAC RC {SITE.cac}</p>
          </div>

          <LeadForm
            kind="contact"
            title="Send us a message"
            submitLabel="Send message"
            successMessage="Your message has reached us. We reply within 24 business hours."
            privacyNote="We use your details only to reply."
            fields={[
              { name: 'fullName', label: 'Your name', autoComplete: 'name' },
              { name: 'reach', label: 'Email or WhatsApp number' },
              { name: 'topic', label: 'What is this about?', type: 'select', options: ['An article', 'Being featured', 'Training', 'A project or services', 'Something else'] },
              { name: 'message', label: 'Your message', type: 'textarea' },
            ]}
          />
        </Wrap>
      </section>

      <section id="booking" className="scroll-mt-6" aria-labelledby="booking-heading">
        <div className="mx-auto flex max-w-[760px] flex-col gap-4 px-5 py-14 md:py-20">
          <h2 id="booking-heading" className={H2}>Book a free discovery call</h2>
          <p className="text-brand-slate">30 minutes. No commitment. A conversation about your goals.</p>
          <div className="rounded-2xl border p-6 md:p-8">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  )
}

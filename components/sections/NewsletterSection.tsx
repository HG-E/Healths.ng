import { Mail } from 'lucide-react'
import { NewsletterForm } from '@/components/site/NewsletterForm'
import { H2, Wrap } from '@/components/site/ui'

export function NewsletterSection() {
  return (
    <section id="newsletter" className="bg-brand-teal-50" aria-labelledby="newsletter-heading">
      <Wrap className="grid items-center gap-5 py-14 md:grid-cols-2 md:py-[72px]">
        <div className="reveal flex flex-col items-start gap-3">
          <span className="flex size-14 -rotate-6 items-center justify-center rounded-2xl bg-brand-gold text-brand-charcoal shadow-[0_8px_22px_rgba(26,26,46,0.14)]">
            <Mail size={26} aria-hidden="true" />
          </span>
          <h2 id="newsletter-heading" className={H2}>Get a health article by email each week</h2>
          <p className="text-[17px] leading-relaxed text-brand-slate">
            Written in simple English. We won&apos;t spam you, and you can unsubscribe at any time.
          </p>
        </div>
        <NewsletterForm />
      </Wrap>
    </section>
  )
}

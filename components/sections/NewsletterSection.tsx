import { Mail } from 'lucide-react'
import { NewsletterForm } from '@/components/site/NewsletterForm'
import { H2, Wrap } from '@/components/site/ui'

export function NewsletterSection() {
  return (
    <section id="newsletter" className="bg-brand-teal-50" aria-labelledby="newsletter-heading">
      <Wrap className="grid items-center gap-8 py-14 md:grid-cols-2 md:py-[72px]">
        <div className="reveal flex flex-col items-start gap-3">
          <span className="flex size-14 -rotate-6 items-center justify-center rounded-2xl bg-brand-gold text-brand-charcoal shadow-[0_8px_22px_rgba(26,26,46,0.14)]">
            <Mail size={26} aria-hidden="true" />
          </span>
          <h2 id="newsletter-heading" className={H2}>One useful health read, every week.</h2>
          <p className="text-[17px] leading-relaxed text-brand-slate">
            Plain-language health reading in your inbox. No spam. Unsubscribe any time.
          </p>
        </div>
        <NewsletterForm />
      </Wrap>
    </section>
  )
}

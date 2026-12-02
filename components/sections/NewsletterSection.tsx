import { NewsletterForm } from '@/components/site/NewsletterForm'
import { H2, Wrap } from '@/components/site/ui'

export function NewsletterSection() {
  return (
    <section id="newsletter" className="bg-brand-teal-50" aria-labelledby="newsletter-heading">
      <Wrap className="grid items-center gap-8 py-14 md:grid-cols-2 md:py-[72px]">
        <div className="flex flex-col gap-3">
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

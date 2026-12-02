import { PageWrapper } from '@/components/layout/PageWrapper'
import { ButtonLink, H2 } from '@/components/site/ui'

export default function NotFound() {
  return (
    <PageWrapper>
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-5 px-5 py-24 text-center">
        <span className="text-xs font-bold tracking-[0.12em] text-brand-teal">404</span>
        <h1 className={H2}>We could not find that page.</h1>
        <p className="text-brand-slate">It may have moved. Try the articles, or tell us what you were looking for.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/articles" variant="outline">Read articles</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
        </div>
      </div>
    </PageWrapper>
  )
}

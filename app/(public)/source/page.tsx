import type { Metadata } from 'next'
import Link from 'next/link'
import { ClipboardList, FlaskConical, MessageSquareText, Package, Search, Share2, ShieldCheck, Store, TestTube, Wrench } from 'lucide-react'
import { SourceHeader, SupplierCard } from '@/components/source/Parts'
import { ButtonLink, CARD, CtaBand, H2, Wrap, ACTION, TEXT_LINK } from '@/components/site/ui'
import { CATEGORIES } from '@/lib/source/options'
import { getSuppliers } from '@/lib/source/data'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Source: help for laboratories',
  description: 'Looking for laboratory equipment, a repair, supplies or a service in Nigeria? Tell us what you need. Asking for help is free.',
  path: '/source',
})

export const revalidate = 60

const icons = { repair: Wrench, equipment: FlaskConical, consumables: Package, reagents: TestTube, services: Search, sharing: Share2, other: MessageSquareText }

const steps = [
  { icon: ClipboardList, title: 'Tell us what you need', body: 'The item or service, your state and how soon. It takes a few minutes.' },
  { icon: Search, title: 'We look', body: 'A person reads your request and looks for suppliers who can help.' },
  { icon: ShieldCheck, title: 'You see what we checked', body: 'We also say what we haven’t. You decide whether to go ahead, then tell us how it went.' },
]

export default function SourcePage() {
  const suppliers = getSuppliers()
  return (
    <>
      <SourceHeader
        title="Looking for lab equipment, a repair, supplies or a service?"
        lead="Tell us what you need. We help you look for a supplier and tell you what we have checked about them. Asking for help is free."
        crumbs={[{ label: 'Source' }]}
      >
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href="/source/request" variant="gold">Request help</ButtonLink>
          <ButtonLink href="/source/suppliers" variant="outlineWhite">Browse suppliers</ButtonLink>
        </div>
      </SourceHeader>

      <section aria-labelledby="need-heading">
        <Wrap className="flex flex-col gap-6 py-8 md:py-16">
          <h2 id="need-heading" className={H2}>What do you need?</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {CATEGORIES.map(({ value, label }) => {
              const Icon = icons[value]
              return (
                <Link key={value} href={`/source/request?category=${value}`} className="flex min-h-28 flex-col gap-3 rounded-2xl border p-4 hover:border-brand-teal active:bg-brand-teal-50">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-teal-50"><Icon size={22} className="text-brand-teal" aria-hidden="true" /></span>
                  <b className="text-[15px] leading-snug">{label}</b>
                </Link>
              )
            })}
          </div>
          <p className="text-sm leading-relaxed text-brand-slate">
            We do not handle microbes, strains, clinical samples or controlled chemicals. <Link href="/source/trust#rules" className={TEXT_LINK}>See the rules</Link>.
          </p>
        </Wrap>
      </section>

      <section className="bg-brand-off-white" aria-labelledby="how-heading">
        <Wrap className="flex flex-col gap-6 py-8 md:py-16">
          <h2 id="how-heading" className={H2}>How it works</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className={`${CARD} flex flex-col gap-2`}>
                <Icon size={24} className="text-brand-teal" aria-hidden="true" />
                <b className="font-display text-lg">{i + 1}. {title}</b>
                <span className="text-[15px] leading-relaxed text-brand-slate">{body}</span>
              </li>
            ))}
          </ol>
          <Link href="/source/trust" className={`${ACTION} py-2`}>What we check, how reviews work and how we earn</Link>
        </Wrap>
      </section>

      {suppliers.length > 0 && (
        <section aria-labelledby="suppliers-heading">
          <Wrap className="flex flex-col gap-6 py-8 md:py-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="suppliers-heading" className={H2}>Suppliers</h2>
              <Link href="/source/suppliers" className={ACTION}>See all</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {suppliers.slice(0, 3).map((s) => <SupplierCard key={s.slug} supplier={s} />)}
            </div>
          </Wrap>
        </section>
      )}

      <section aria-label="Take part">
        <Wrap className="grid gap-4 py-12 md:grid-cols-2 md:py-16">
          <div className={`${CARD} flex flex-col items-start gap-3`}>
            <ClipboardList size={26} className="text-brand-teal" aria-hidden="true" />
            <h2 className="text-xl font-extrabold">Lab needs survey</h2>
            <p className="text-brand-slate">What have you struggled to buy or repair? About 3 minutes. You can answer without giving your name.</p>
            <ButtonLink href="/source/survey" variant="outline">Take the survey</ButtonLink>
          </div>
          <div className={`${CARD} flex flex-col items-start gap-3`}>
            <Store size={26} className="text-brand-teal" aria-hidden="true" />
            <h2 className="text-xl font-extrabold">Do you supply or repair?</h2>
            <p className="text-brand-slate">Apply to be listed. A basic listing is free. Paid options may come later, and we will tell you first.</p>
            <ButtonLink href="/source/list-your-business" variant="outline">List your business</ButtonLink>
          </div>
        </Wrap>
      </section>

      <CtaBand title="Is your lab waiting for something? Tell us.">
        <ButtonLink href="/source/request" variant="gold">Request help</ButtonLink>
      </CtaBand>
    </>
  )
}

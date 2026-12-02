import type { Metadata } from 'next'
import { SupplierDirectory } from '@/components/source/SupplierDirectory'
import { SourceHeader } from '@/components/source/Parts'
import { ButtonLink, H2, Wrap } from '@/components/site/ui'
import { getSuppliers } from '@/lib/source/data'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Laboratory suppliers and service providers',
  description: 'Search laboratory suppliers, repair engineers and service providers, and see exactly what Healths.ng has checked.',
  path: '/source/suppliers',
})

export const revalidate = 60

export default function SuppliersPage() {
  const suppliers = getSuppliers()
  return (
    <>
      <SourceHeader title="Suppliers and service providers" lead="Each profile shows what was checked and when." crumbs={[{ label: 'Source', href: '/source' }, { label: 'Suppliers' }]} />
      <Wrap className="py-8 md:py-12">
        {suppliers.length > 0 ? (
          <SupplierDirectory suppliers={suppliers} />
        ) : (
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 py-10 text-center">
            <h2 className={H2}>We are checking our first suppliers.</h2>
            <p className="leading-relaxed text-brand-slate">We would rather show an empty list than an unchecked one. You can still ask us for help today.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="/source/request">Request help</ButtonLink>
              <ButtonLink href="/source/list-your-business" variant="outline">List your business</ButtonLink>
            </div>
          </div>
        )}
      </Wrap>
    </>
  )
}

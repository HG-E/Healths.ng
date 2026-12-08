import type { Metadata } from 'next'
import { ReviewPanel } from '@/components/source/ReviewPanel'
import { SourceHeader } from '@/components/source/Parts'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({ title: 'Review a supplier', description: 'For invited buyers.', path: '/source/review', noIndex: true })

export default function ReviewPage() {
  return (
    <>
      <SourceHeader title="Review your supplier" lead="Your answer will help other laboratories choose." crumbs={[{ label: 'Source', href: '/source' }, { label: 'Review' }]} />
      <div className="mx-auto max-w-[680px] px-4 py-8 md:py-12">
        <ReviewPanel />
      </div>
    </>
  )
}

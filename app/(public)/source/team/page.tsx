import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InviteTool } from '@/components/source/InviteTool'
import { SourceHeader } from '@/components/source/Parts'
import { getSuppliers } from '@/lib/source/data'
import { teamKeyEnabled } from '@/lib/source/token'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({ title: 'Source team', description: 'Team tool.', path: '/source/team', noIndex: true })

export const dynamic = 'force-dynamic'

export default function TeamPage() {
  if (!teamKeyEnabled()) notFound()
  const suppliers = getSuppliers().map(({ slug, name }) => ({ slug, name }))
  return (
    <>
      <SourceHeader title="Invite a buyer to review" lead="Only for requests you actually handled." crumbs={[{ label: 'Source', href: '/source' }, { label: 'Team' }]} />
      <div className="mx-auto max-w-[560px] px-4 py-8 md:py-12">
        {suppliers.length > 0 ? <InviteTool suppliers={suppliers} /> : <p>Publish a supplier first.</p>}
      </div>
    </>
  )
}

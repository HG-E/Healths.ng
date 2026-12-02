import type { Metadata } from 'next'
import { UnsubscribeButton } from '@/components/site/UnsubscribeButton'
import { H2, TEXT_LINK } from '@/components/site/ui'
import { SITE } from '@/lib/site'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Unsubscribe',
  description: 'Stop receiving the Healths.ng newsletter.',
  path: '/unsubscribe',
  noIndex: true,
})

interface PageProps {
  searchParams: Promise<{ email?: string; token?: string }>
}

export default async function UnsubscribePage({ searchParams }: PageProps) {
  const { email, token } = await searchParams

  return (
    <div className="mx-auto flex max-w-[560px] flex-col items-center gap-5 px-5 py-20 text-center">
      <h1 className={H2}>Newsletter unsubscribe</h1>
      {email && token ? (
        <UnsubscribeButton email={email} token={token} />
      ) : (
        <p className="leading-relaxed text-brand-slate">
          Use the unsubscribe link in your newsletter email, or write to{' '}
          <a href={`mailto:${SITE.email}?subject=Unsubscribe`} className={TEXT_LINK}>{SITE.email}</a> and we will remove you.
        </p>
      )}
    </div>
  )
}

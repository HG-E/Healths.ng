'use client'

import { BUTTON, H2 } from '@/components/site/ui'
import { whatsappLink } from '@/lib/site'

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center gap-5 px-5 py-24 text-center">
      <h1 className={H2}>Something went wrong on our side.</h1>
      <p className="text-brand-slate">Please try again. If it keeps happening, tell us on WhatsApp.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => retry()} className={BUTTON.primary}>Try again</button>
        <a href={whatsappLink('Hello Healths.ng, a page on your website showed an error.')} target="_blank" rel="noopener noreferrer" className={BUTTON.outline}>
          Message us on WhatsApp
        </a>
      </div>
    </div>
  )
}

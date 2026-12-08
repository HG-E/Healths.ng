'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { Download, Share, Smartphone } from 'lucide-react'
import { BUTTON, Wrap } from '@/components/site/ui'
import { track } from '@/lib/track'
import { cn } from '@/lib/utils'

interface InstallEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

// The browser may offer installation before this component appears, so listen early.
let saved: InstallEvent | null = null
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    saved = event as InstallEvent
    notify()
  })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Shows only where adding the site to the home screen is actually possible. */
export function InstallApp() {
  const prompt = useSyncExternalStore(subscribe, () => saved, () => null)
  // iPhones have no install prompt; they need the two steps spelled out.
  const [iphone, setIphone] = useState(false)

  useEffect(() => {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent)
    const installed = window.matchMedia('(display-mode: standalone)').matches
    // eslint-disable-next-line react-hooks/set-state-in-effect -- only known in the browser
    setIphone(ios && !installed)
  }, [])

  if (!prompt && !iphone) return null

  async function install() {
    if (!saved) return
    await saved.prompt()
    const { outcome } = await saved.userChoice
    track('app_install_prompt', { outcome })
    saved = null
    notify()
  }

  return (
    <section aria-labelledby="install-heading" className="lg:hidden">
      <Wrap className="py-10">
        <div className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-brand-teal-dark to-brand-charcoal p-6 text-white">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-gold text-brand-charcoal">
            <Smartphone size={24} aria-hidden="true" />
          </span>
          <h2 id="install-heading" className="text-[22px] font-extrabold leading-tight">Add Healths.ng to your phone</h2>
          <p className="text-[15px] leading-relaxed text-white/90">It opens with one tap, like an app, and you don&apos;t need an app store.</p>
          {prompt ? (
            <button type="button" onClick={install} className={cn(BUTTON.gold, 'cursor-pointer gap-2')}>
              <Download size={20} aria-hidden="true" />
              Add to home screen
            </button>
          ) : (
            <p className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 text-[15px] leading-relaxed">
              <Share size={20} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
              <span>Tap the Share button in your browser, then <b>Add to Home Screen</b>.</span>
            </p>
          )}
        </div>
      </Wrap>
    </section>
  )
}

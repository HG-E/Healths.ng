import Image from 'next/image'
import type { Spotlight } from '@/lib/content/site'
import { initials } from '@/components/site/ui'
import { cn } from '@/lib/utils'

export function SpotlightPortrait({ spotlight, className, sizes }: { spotlight: Spotlight; className?: string; sizes: string }) {
  return (
    <span className={cn('relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-teal to-brand-green font-display text-2xl font-extrabold text-white', className)}>
      {spotlight.portrait ? (
        <Image src={spotlight.portrait} alt={spotlight.name} fill className="object-cover" sizes={sizes} />
      ) : (
        initials(spotlight.name)
      )}
    </span>
  )
}

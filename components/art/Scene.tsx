import type { LucideIcon } from 'lucide-react'
import { Portrait } from '@/components/sections/HeroIllustration'
import { cn } from '@/lib/utils'

type Person = 'doctor' | 'nurse' | 'scientist'

const backdrops: Record<Person, string> = {
  doctor: 'bg-[#fde6b3]',
  nurse: 'bg-[#bfe5e1]',
  scientist: 'bg-[#cdeedd]',
}

interface SceneProps {
  person: Person
  /** Two icons that say what the page or section is about. */
  icons: [LucideIcon, LucideIcon]
  /** A short line in the speech bubble. Decorative: never put facts only here. */
  says?: string
  className?: string
}

/**
 * An illustrated professional with a speech bubble and two topic badges.
 * Motion runs once (see .calm in globals.css), so it needs no pause control.
 */
export function Scene({ person, icons: [First, Second], says, className }: SceneProps) {
  return (
    <div aria-hidden="true" className={cn('calm relative mx-auto aspect-square w-full max-w-[250px] shrink-0 text-brand-charcoal sm:max-w-[320px]', className)}>
      <div className="absolute inset-[6%] rounded-full bg-[#cfeceb]" />
      <div className={cn('rise absolute bottom-[6%] left-[23%] aspect-[4/5.4] w-[54%] overflow-hidden rounded-t-full rounded-b-[18px] shadow-[0_10px_28px_rgba(8,85,85,0.18)]', backdrops[person])}>
        <Portrait person={person} />
      </div>
      <span className="bob absolute left-[3%] top-[48%] flex size-[21%] items-center justify-center rounded-2xl bg-white shadow-[0_8px_22px_rgba(26,26,46,0.16)]">
        <First className="size-1/2 text-brand-teal" />
      </span>
      <span className="bob bob-late absolute right-[3%] top-[26%] flex size-[21%] items-center justify-center rounded-2xl bg-brand-gold shadow-[0_8px_22px_rgba(26,26,46,0.16)]">
        <Second className="size-1/2 text-brand-charcoal" />
      </span>
      {says && (
        <span className="pop-in absolute left-0 top-[8%] max-w-[48%] rounded-2xl rounded-br-sm bg-white px-3 py-2 font-display text-[13px] font-extrabold leading-snug text-brand-teal-dark shadow-[0_8px_22px_rgba(26,26,46,0.14)] sm:text-sm">
          {says}
        </span>
      )}
    </div>
  )
}

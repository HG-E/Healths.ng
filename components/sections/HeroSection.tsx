import type { CSSProperties } from 'react'
import Link from 'next/link'
import { SITE } from '@/lib/site'
import { BadgeCheck, Check, Pause, PenLine, Play } from 'lucide-react'
import type { Reviewer } from '@/lib/content/site'
import { ButtonLink, Wrap, initials } from '@/components/site/ui'
import { SearchForm } from '@/components/site/SearchForm'
import { Greeting, Portrait } from '@/components/sections/HeroIllustration'
import { cn } from '@/lib/utils'
import styles from './HeroSection.module.css'

const arch = 'size-full overflow-hidden rounded-t-full rounded-b-[18px] shadow-[0_10px_28px_rgba(8,85,85,0.18)] transition-[translate] duration-300 hover:-translate-y-1.5'

// `delay` staggers the entrance; `phase` keeps the three from blinking in unison.
const portraits = [
  { person: 'doctor', position: 'left-[3%] top-[24%] w-[31%]', bg: 'bg-[#fde6b3]', delay: '0.25s', phase: '-1.7s' },
  { person: 'scientist', position: 'right-[3%] top-[24%] w-[31%]', bg: 'bg-[#cdeedd]', delay: '0.4s', phase: '-3.4s' },
  { person: 'nurse', position: 'left-[30.5%] top-0 w-[39%]', bg: 'bg-[#bfe5e1]', delay: '0.1s', phase: '0s' },
] as const

// Everyday questions, each linked to the article that answers it.
const questions = [
  { label: 'Is this malaria?', href: '/articles/signs-of-malaria-in-nigeria' },
  { label: 'Could it be depression?', href: '/articles/depression-in-nigeria-household' },
  { label: 'Which net for my baby?', href: '/articles/mosquito-nets-for-baby-cribs-in-nigeria' },
]

const delay = (value: string) => ({ '--delay': value }) as CSSProperties

export function HeroSection({ reviewer }: { reviewer?: Reviewer }) {
  return (
    <section className={cn('overflow-hidden bg-gradient-to-b from-brand-teal-50 to-white', styles.stage)} aria-labelledby="hero-heading">
      <Wrap className="grid grid-cols-[minmax(0,1fr)] items-center gap-3 pb-7 pt-3 md:gap-8 md:pb-16 md:pt-14 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col gap-3.5 md:gap-[22px]">
          <h1 id="hero-heading" className={cn('text-balance font-display text-[34px] font-extrabold leading-[1.1] md:text-[56px] xl:text-[60px]', styles.slide)}>
            Understand your health.{' '}
            <span className={cn('bg-gradient-to-r from-brand-gold/55 to-brand-gold/55 bg-[length:100%_0.22em] bg-[position:0_92%] bg-no-repeat text-brand-teal', styles.marker)}>
              Know your next step.
            </span>
          </h1>
          <p className={cn('max-w-[520px] text-[17px] leading-relaxed text-brand-slate md:text-xl', styles.slide)} style={delay('0.08s')}>
            We explain common health problems, from malaria to depression, in everyday English and with life in Nigeria in mind. Every article is free to read.
          </p>
          <div className={cn('flex flex-col', styles.fade)} style={delay('0.14s')}>
            <ButtonLink href="/articles" variant="gold" className="min-h-[52px] self-start text-base md:text-[17px]">
              Find health answers
            </ButtonLink>
            <p className="pt-2.5 text-sm leading-snug text-brand-slate md:text-[15px]">
              Do you run a clinic, lab or practice? Ask us for a{' '}
              <Link href="/free-review" className="inline-block py-1 font-bold text-brand-teal-dark underline underline-offset-4">
                free review of how you look online
              </Link>
            </p>
          </div>
          <div className={styles.fade} style={delay('0.2s')}>
            <SearchForm />
          </div>
          <div className={cn('flex flex-col gap-2.5', styles.fade)} style={delay('0.32s')}>
            <p id="hero-questions" className="text-sm font-bold text-brand-slate">Start with a question:</p>
            <ul aria-labelledby="hero-questions" className="flex flex-wrap gap-2">
              {questions.map(({ label, href }) => (
                <li key={href} className="shrink-0">
                  <Link href={href} className="inline-flex min-h-10 items-center rounded-full rounded-bl-sm border border-brand-teal/30 bg-white px-3.5 text-[13px] md:min-h-11 md:text-sm font-bold text-brand-teal-dark transition-[translate,border-color] duration-200 hover:border-brand-teal motion-safe:hover:-translate-y-0.5">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ul className={cn('flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-bold text-brand-teal-dark', styles.fade)} style={delay('0.44s')}>
            <li className="flex items-center gap-1.5">
              <PenLine size={16} className="text-brand-green" aria-hidden="true" />
              Named author on every article
            </li>
            <li className="flex items-center gap-1.5">
              <BadgeCheck size={16} className="text-brand-green" aria-hidden="true" />
              Registered company, CAC RC {SITE.cac}
            </li>
          </ul>
        </div>

        <div className={cn('relative order-first mx-auto w-full max-w-[232px] sm:max-w-[420px] lg:order-none lg:max-w-[520px]', !reviewer && '-mb-7 sm:-mb-12 lg:mb-0')}>
          <div className="relative aspect-[1/0.92] w-full">
            <div role="img" aria-label="Illustration of three smiling Nigerian health professionals, one of them waving" className="absolute inset-0">
              <div aria-hidden="true" className={cn('absolute bottom-[14%] left-[8%] right-[8%] top-[6%] rounded-full bg-[#cfeceb]', styles.fade)} />
              <div aria-hidden="true" className={cn('absolute right-[2%] top-[2%] aspect-square w-[16%] rounded-full bg-brand-gold', styles.sun)} />
              {portraits.map((p) => (
                <div key={p.person} className={cn('absolute aspect-[4/5.4]', p.position, styles.rise)} style={{ '--delay': p.delay, '--phase': p.phase } as CSSProperties}>
                  <div className={cn(arch, p.bg)}>
                    <Portrait person={p.person} />
                  </div>
                </div>
              ))}
            </div>
            <Greeting />
            {/* Shown only once a real reviewer exists in the CMS. */}
            {reviewer && (
              <div className={cn('absolute left-[4%] right-[4%] top-[74%] flex items-center gap-3 rounded-2xl bg-white px-3.5 py-3 text-sm leading-snug shadow-[0_12px_30px_rgba(26,26,46,0.16)]', styles.pop)}>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-teal font-bold text-white">
                  {initials(reviewer.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <b>Reviewer: {reviewer.name}</b>
                  <br />
                  <span className="text-brand-slate">{reviewer.credential}</span>
                </span>
                <Check size={20} strokeWidth={3} className="text-brand-green" aria-hidden="true" />
              </div>
            )}
          </div>
          <label className={cn('absolute bottom-[15%] right-0 size-9 cursor-pointer items-center justify-center rounded-full bg-white text-brand-teal-dark shadow-md has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-gold', styles.pause)}>
            <input type="checkbox" className={cn('peer sr-only', styles.pauseInput)} aria-label="Pause animation" />
            <Pause size={15} className="peer-checked:hidden" aria-hidden="true" />
            <Play size={15} className="hidden peer-checked:block" aria-hidden="true" />
          </label>
        </div>
      </Wrap>
    </section>
  )
}

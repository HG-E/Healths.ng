import Link from 'next/link'
import { Check } from 'lucide-react'
import type { Reviewer } from '@/lib/content/site'
import { ButtonLink, Wrap, initials } from '@/components/site/ui'
import { cn } from '@/lib/utils'

const arch = 'absolute aspect-[4/5.4] overflow-hidden rounded-t-full rounded-b-[18px] shadow-[0_10px_28px_rgba(8,85,85,0.18)]'

const portraits = [
  { src: '/images/hero/doctor.svg', className: 'left-[3%] top-[24%] w-[31%] bg-[#fde6b3]' },
  { src: '/images/hero/scientist.svg', className: 'right-[3%] top-[24%] w-[31%] bg-[#cdeedd]' },
  { src: '/images/hero/nurse.svg', className: 'left-[30.5%] top-0 w-[39%] bg-[#bfe5e1]' },
]

export function HeroSection({ reviewer }: { reviewer?: Reviewer }) {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-brand-teal-50 to-white" aria-labelledby="hero-heading">
      <Wrap className="grid items-center gap-8 pb-12 pt-8 md:pb-[72px] md:pt-20 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-4 md:gap-[22px]">
          <span className="text-xs font-bold tracking-[0.12em] text-brand-teal-dark">
            FOR NIGERIANS, BY NIGERIAN PROFESSIONALS
          </span>
          <h1 id="hero-heading" className="font-display text-[34px] font-extrabold leading-[1.06] md:text-[56px] xl:text-[60px]">
            Health advice you can trust. <span className="text-brand-teal">From people you can see.</span>
          </h1>
          <p className="max-w-[520px] text-[17px] leading-relaxed text-brand-slate md:text-xl">
            Plain-language health reading for Nigerians, with a named author on every article.
          </p>
          <ButtonLink href="/articles" variant="gold" className="min-h-14 px-7 text-[17px] shadow-[0_6px_16px_rgba(232,160,32,0.35)] sm:self-start">
            Read trusted articles
          </ButtonLink>
          <div className="flex flex-wrap gap-x-6 gap-y-1 font-bold">
            <Link href="/for-professionals" className="py-2.5 text-brand-teal-dark underline underline-offset-2">
              I&apos;m a health professional →
            </Link>
            <Link href="/services" className="py-2.5 text-brand-teal-dark underline underline-offset-2">
              I run an organisation →
            </Link>
          </div>
        </div>

        <div className="order-first mx-auto w-full max-w-[340px] sm:max-w-[520px] lg:order-none">
          <div role="img" aria-label="Illustration of three smiling Nigerian health professionals" className="relative aspect-[1/0.92] w-full">
            <div aria-hidden="true" className="absolute bottom-[14%] left-[8%] right-[8%] top-[6%] rounded-full bg-[#cfeceb]" />
            <div aria-hidden="true" className="absolute right-[2%] top-[2%] aspect-square w-[16%] rounded-full bg-brand-gold" />
            {portraits.map(({ src, className }) => (
              <div key={src} className={cn(arch, className)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="block size-full" />
              </div>
            ))}
            {/* Shown only once a real reviewer exists in the CMS. */}
            {reviewer && (
              <div className="absolute left-[4%] right-[4%] top-[74%] flex items-center gap-3 rounded-2xl bg-white px-3.5 py-3 text-sm leading-snug shadow-[0_12px_30px_rgba(26,26,46,0.16)]">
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
        </div>
      </Wrap>
    </section>
  )
}

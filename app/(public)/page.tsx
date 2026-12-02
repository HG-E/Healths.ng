import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { BadgeCheck, BookOpen, Building2, GraduationCap, Landmark, Monitor, Newspaper, ShieldCheck, Star, Stethoscope, User } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { reviewSteps } from '@/components/art/steps-data'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { HeroSection } from '@/components/sections/HeroSection'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { ButtonLink, Eyebrow, H2, TEXT_LINK, Wrap } from '@/components/site/ui'
import { getActiveCategories, getAllArticles } from '@/lib/content/articles'
import { getReviewers, getSiteSettings, getSpotlights } from '@/lib/content/site'
import { ASM } from '@/lib/site'
import { cn } from '@/lib/utils'

const description =
  'Plain-language health articles for Nigerians, visibility for health professionals, and digital services for healthcare organisations.'

export const metadata: Metadata = {
  title: { absolute: 'Healths.ng | Health advice you can trust, from people you can see' },
  description,
  openGraph: { title: 'Healths.ng', description },
}

export const revalidate = 60

const paths = [
  { icon: BookOpen, href: '/articles', label: 'I WANT HEALTH ANSWERS', title: 'Read advice you can trust', body: 'Plain-language articles, each with a named author.', action: 'Browse articles' },
  { icon: Stethoscope, href: '/for-professionals', label: "I'M A HEALTH PROFESSIONAL", title: 'Get recognised for your work', body: 'Be featured, review articles, or learn to build your name online.', action: 'Apply to be featured' },
  { icon: Building2, href: '/free-review', label: 'I RUN A HEALTHCARE ORGANISATION', title: 'Get found by more patients and partners', body: 'Start with a free review of how you look online. No cost, no obligation.', action: 'Get my free review', highlight: true },
]

const services = [
  { icon: Monitor, href: '/services/healthcare-digital-transformation', title: 'Be found by patients', body: 'Website, Google listing and social pages that bring enquiries' },
  { icon: User, href: '/services/professional-researcher-visibility', title: 'Be known as the expert', body: 'LinkedIn, ORCID and research profiles for professionals' },
  { icon: Landmark, href: '/services/conference-institutional-platforms', title: 'Run your event online', body: 'Conference and institution websites, built, hosted, launched' },
  { icon: Newspaper, href: '/services/health-media-content', title: 'Publish content people trust', body: 'Articles and newsletters in your voice' },
  { icon: GraduationCap, href: '/services/training-capacity-building', title: 'Train your team', body: 'Digital skills cohorts and in-house sessions' },
]

const SECTION = 'py-14 md:py-24'

export default async function HomePage() {
  const [articles, categories] = await Promise.all([getAllArticles(3), getActiveCategories()])
  const reviewers = getReviewers()
  const spotlight = getSpotlights()[0]
  const settings = getSiteSettings()

  return (
    <>
      <HeroSection reviewer={reviewers[0]} />

      <section aria-labelledby="paths-heading">
        <Wrap className="flex flex-col gap-4 pb-10 pt-8 md:gap-5 md:pt-14">
          <h2 id="paths-heading" className="font-display text-2xl font-extrabold md:text-[30px]">Start where you are</h2>
          <div className="reveal-group grid gap-3 md:grid-cols-3 md:gap-5">
            {paths.map(({ icon: Icon, href, label, title, body, action, highlight }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'group grid grid-cols-[auto_1fr] content-start gap-x-4 gap-y-1 rounded-2xl border-2 p-4 md:flex md:flex-col md:gap-2.5 transition-[translate,border-color] duration-200 hover:border-brand-teal motion-safe:hover:-translate-y-1 md:p-7 active:bg-brand-teal-50',
                  highlight && 'border-brand-teal bg-brand-teal-50'
                )}
              >
                <span className="row-span-3 flex size-14 items-center justify-center rounded-t-full rounded-b-xl bg-[#fde6b3] text-brand-teal-dark motion-safe:transition-transform motion-safe:group-hover:-rotate-6">
                  <Icon size={26} aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold tracking-[0.08em] text-brand-teal md:text-xs md:tracking-[0.1em]">{label}</span>
                <span className="font-display text-lg font-bold leading-tight md:text-[22px]">{title}</span>
                <span className="text-sm leading-normal text-brand-slate md:text-[15px] md:leading-relaxed">{body}</span>
                <span className="col-start-2 mt-auto pt-1.5 text-sm font-bold text-brand-teal md:text-base">{action} →</span>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>

      {reviewers.length > 0 && (
        <section className="bg-brand-teal-50" aria-label="Our reviewers">
          <Wrap className="flex flex-wrap items-center justify-between gap-5 py-7">
            <p className="flex items-center gap-3.5 text-[17px] font-bold text-brand-teal-dark">
              <ShieldCheck size={24} className="shrink-0" aria-hidden="true" />
              Reviewed articles carry the reviewer&apos;s name.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {reviewers.map((r) => (
                <span key={r.slug} className="rounded-full bg-white px-3.5 py-2 text-sm font-bold">
                  {r.name}{r.credential && `, ${r.credential}`}
                </span>
              ))}
              <Link href="/about#reviewers" className={TEXT_LINK}>Meet the reviewers and read our editorial policy</Link>
            </div>
          </Wrap>
        </section>
      )}

      {articles.length > 0 && (
        <section aria-labelledby="latest-heading">
          <Wrap className={cn(SECTION, 'flex flex-col gap-8')}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="latest-heading" className={H2}>Latest health articles</h2>
              <Link href="/articles" className={TEXT_LINK}>View all articles</Link>
            </div>
            <div className="swipe reveal gap-4 md:grid md:grid-cols-3 md:gap-6">
              {articles.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
            </div>
            <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto whitespace-nowrap px-5 py-1 md:mx-0 md:flex-wrap md:px-0">
              {categories.map(({ value, label }) => (
                <Link key={value} href={`/articles?category=${value}`} className="rounded-full bg-brand-warm-gray px-4 py-2.5 text-sm font-bold hover:bg-brand-teal-50">
                  {label}
                </Link>
              ))}
            </div>
          </Wrap>
        </section>
      )}

      <section className="bg-brand-off-white" aria-labelledby="pros-heading">
        <Wrap className={cn(SECTION, 'grid items-center gap-10 md:grid-cols-2 md:gap-14')}>
          {spotlight?.portrait ? (
            <div className="relative h-64 overflow-hidden rounded-2xl md:h-[380px]">
              <Image src={spotlight.portrait} alt={spotlight.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 560px" />
            </div>
          ) : (
            <Scene person="scientist" icons={[Star, BadgeCheck]} says="Can people find my work?" className="order-last sm:max-w-[400px] md:order-first" />
          )}
          <div className="flex max-w-[720px] flex-col gap-5">
            <Eyebrow>For health professionals</Eyebrow>
            <h2 id="pros-heading" className={H2}>Your expertise deserves to be found.</h2>
            <p className="text-[17px] leading-relaxed text-brand-slate md:text-lg">
              Get a Spotlight profile, learn to build your LinkedIn and research presence, and be visible to the people looking for you.
            </p>
            {spotlight && (
              <Link href={`/spotlights/${spotlight.slug}`} className="flex flex-col gap-1.5 rounded-xl border bg-white p-5 hover:border-brand-teal">
                <span className="text-xs font-bold tracking-[0.08em] text-brand-teal">LATEST SPOTLIGHT{spotlight.sponsored && ' · SPONSORED'}</span>
                <span className="font-display text-xl font-bold">{[spotlight.name, spotlight.specialty].filter(Boolean).join(', ')}</span>
                {spotlight.oneLine && <span className="text-[15px] text-brand-slate">{spotlight.oneLine}</span>}
              </Link>
            )}
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href="/get-featured" variant="gold">Get featured</ButtonLink>
              <ButtonLink href="/spotlights" variant="outline">{spotlight ? 'Read Spotlights' : 'About Spotlights'}</ButtonLink>
            </div>
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="services-heading">
        <Wrap className={cn(SECTION, 'flex flex-col gap-8')}>
          <div className="flex max-w-[720px] flex-col gap-2.5">
            <Eyebrow>Healths.ng Services</Eyebrow>
            <h2 id="services-heading" className={H2}>Get found by the patients and partners looking for you.</h2>
            <p className="text-[17px] leading-relaxed text-brand-slate md:text-lg">
              We run a Nigerian health publication, so we know what earns trust. We build the same for hospitals, laboratories, researchers and associations.
            </p>
          </div>
          <div className="reveal-group grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5">
            {services.map(({ icon: Icon, href, title, body }) => (
              <Link key={href} href={href} className="flex flex-col gap-2 rounded-2xl border p-4 last:odd:col-span-2 lg:last:odd:col-span-1 md:p-5 active:bg-brand-teal-50 transition-[translate,border-color] duration-200 hover:border-brand-teal motion-safe:hover:-translate-y-1">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-teal-50">
                  <Icon size={22} className="text-brand-teal" aria-hidden="true" />
                </span>
                <b className="leading-snug">{title}</b>
                <span className="text-sm leading-normal text-brand-slate">{body}</span>
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-5 py-2">
            <h3 className="text-xl font-bold">How the free review works</h3>
            <Steps steps={reviewSteps} />
          </div>
          <div className="reveal flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-brand-teal p-6 text-white md:p-8">
            <div className="flex max-w-[680px] flex-col gap-2">
              <h3 className="text-[22px] font-bold leading-tight md:text-[26px]">Not sure where to start? Get a free Digital Presence Review.</h3>
              <p className="leading-relaxed text-white/90">
                We check how you appear on Google, your website, your social pages and your trust signals, then send a one-page plan in 2 business days.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/free-review" variant="gold">Get my free review</ButtonLink>
              <ButtonLink href="/services" variant="outlineWhite">See services and pricing</ButtonLink>
            </div>
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-charcoal text-white" aria-labelledby="work-heading">
        <Wrap className={cn(SECTION, 'flex flex-col gap-8')}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="work-heading" className={H2}>Our work</h2>
            <Link href="/success-stories" className="font-bold text-brand-gold underline underline-offset-2">See the case study</Link>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,640px)_1fr]">
          <Link href="/success-stories" className="reveal flex flex-col gap-3 rounded-2xl bg-brand-charcoal-light p-7 md:p-8">
            <span className="text-xs font-bold tracking-[0.08em] text-brand-gold">CONFERENCE PLATFORM</span>
            <span className="font-display text-[22px] font-bold leading-tight md:text-[26px]">{ASM.name}</span>
            <span className="leading-relaxed text-[#d4d4e0]">
              Website design, development, hosting and deployment for the first ASM Nigeria Conference in Abuja. Healths.ng was Digital Media Partner.
            </span>
            <span className="font-bold text-brand-gold">Read the case study</span>
          </Link>
          <Scene person="doctor" icons={[Monitor, Landmark]} says="The programme is online!" />
          </div>
        </Wrap>
      </section>

      {settings.founderNote && (
        <section aria-label="A note from the founder">
          <div className="mx-auto grid max-w-[1000px] items-center gap-8 px-5 py-14 md:grid-cols-[200px_1fr] md:gap-10 md:px-8 md:py-24">
            <div className="relative h-60 w-[200px] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-teal to-brand-green">
              {settings.founderPhoto && <Image src={settings.founderPhoto} alt="Ekene Hillary" fill className="object-cover" sizes="200px" />}
            </div>
            <div className="flex flex-col gap-3.5">
              <Eyebrow>A note from the founder</Eyebrow>
              <p className="font-display text-[22px] font-bold leading-snug md:text-[26px]">{settings.founderNote}</p>
              <p className="text-[15px] text-brand-slate">
                <b className="text-brand-charcoal">Ekene Hillary</b> · Founder, Healths.ng Media Limited
              </p>
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  )
}

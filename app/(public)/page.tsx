import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { BadgeCheck, BookOpen, Building2, ChevronDown, FlaskConical, GraduationCap, HeartPulse, Landmark, Laptop, Mail, Megaphone, Monitor, Newspaper, PenLine, ShieldCheck, Star, Stethoscope, TrendingUp, User, Users } from 'lucide-react'
import { Scene } from '@/components/art/Scene'
import { Steps } from '@/components/art/Steps'
import { reviewSteps } from '@/components/art/steps-data'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { HeroSection } from '@/components/sections/HeroSection'
import { InstallApp } from '@/components/site/InstallApp'
import { buildMetadata } from '@/lib/utils/seo'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { ButtonLink, Eyebrow, H2, Wrap, ACTION, TEXT_LINK } from '@/components/site/ui'
import { getActiveCategories, getAllArticles } from '@/lib/content/articles'
import { getReviewers, getSiteSettings, getSpotlights } from '@/lib/content/site'
import { ASM, SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

const description =
  'Plain-language health articles for Nigerians, visibility for health professionals, and digital services for healthcare organisations.'

const home = buildMetadata({ title: 'Healths.ng | Understand your health. Know your next step.', description })

export const metadata: Metadata = { ...home, title: { absolute: 'Healths.ng | Understand your health. Know your next step.' } }

export const revalidate = 60

const paths = [
  { icon: BookOpen, href: '/articles', label: 'I WANT HEALTH ANSWERS', title: 'Read about your health', body: 'Simple articles, with the author’s name on each one.', action: 'Browse articles' },
  { icon: Stethoscope, href: '/for-professionals', label: "I'M A HEALTH PROFESSIONAL", title: 'Let more people know your work', body: 'Apply to be featured, review our articles, or learn to build your name online.', action: 'Apply to be featured' },
  { icon: Building2, href: '/free-review', label: 'I RUN A HEALTHCARE ORGANISATION', title: 'Help patients and partners find you', body: 'We start with a free look at how you appear online. You don’t have to hire us.', action: 'Get my free review', highlight: true },
]

const services = [
  { icon: Monitor, href: '/services/healthcare-digital-transformation', title: 'Website and Google listing', body: 'Plus social pages, so patients can find and contact you' },
  { icon: User, href: '/services/professional-researcher-visibility', title: 'Professional profiles', body: 'LinkedIn, ORCID and other research profiles' },
  { icon: Landmark, href: '/services/conference-institutional-platforms', title: 'Conference websites', body: 'For events and institutions. We build, host and launch them' },
  { icon: Newspaper, href: '/services/health-media-content', title: 'Health content', body: 'Articles and newsletters written in your voice' },
  { icon: GraduationCap, href: '/services/training-capacity-building', title: 'Train your team', body: 'Digital skills courses, open or just for your staff' },
]

const topicIcons: Record<string, typeof HeartPulse> = {
  'health-tips': HeartPulse,
  'professional-growth': TrendingUp,
  'digital-skills': Laptop,
  research: FlaskConical,
  'community-health': Users,
}

const standards = [
  { icon: PenLine, title: 'Named authors', body: 'Each article tells you who wrote it. If a professional has reviewed it, you’ll see a badge.' },
  { icon: BadgeCheck, title: 'Licences checked', body: 'We check a professional’s licence before we publish their Spotlight.' },
  { icon: Megaphone, title: 'Paid features labelled', body: 'If someone paid for a feature, we mark it Sponsored.' },
  { icon: ShieldCheck, title: 'No advertising cookies', body: 'We don’t use advertising or retargeting cookies.' },
  { icon: Building2, title: 'Registered in Nigeria', body: `${SITE.name}, CAC RC ${SITE.cac}.` },
  { icon: Mail, title: 'Corrections welcome', body: `Found a mistake? Email ${SITE.email}.` },
]

const faqs = [
  { q: 'Who writes the articles?', a: 'Each article shows the author’s name. If a professional has also reviewed it, you’ll see their name and the review date. No badge means it has not had that review.' },
  { q: 'Can an article replace seeing a health professional?', a: 'No. Our articles give information only. For a diagnosis or treatment, see a licensed professional. In an emergency, go to the nearest health facility.' },
  { q: 'Is the Digital Presence Review really free?', a: 'Yes, and you don’t have to hire us. We send a one-page action plan in 2 business days, and you keep it.' },
  { q: 'How do I get featured?', a: 'Send us your registration details. We check your licence with your professional body and interview you. Nothing is published until you approve the draft.' },
  { q: 'What do services cost?', a: 'Ask us for pricing on WhatsApp or book a free discovery call. Monthly plans run month-to-month after a 3-month minimum.' },
  { q: 'How fast do you reply?', a: 'We reply within 24 business hours.' },
]

const SECTION = 'py-9 md:py-24'

export default async function HomePage() {
  const [all, categories] = await Promise.all([getAllArticles(), getActiveCategories()])
  const articles = all.slice(0, 3)
  const reviewers = getReviewers()
  const spotlight = getSpotlights()[0]
  const settings = getSiteSettings()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                name: 'Healths.ng',
                url: SITE.url,
                inLanguage: 'en-NG',
                potentialAction: { '@type': 'SearchAction', target: `${SITE.url}/articles?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
              },
              { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
            ],
          }),
        }}
      />
      <HeroSection reviewer={reviewers[0]} />

      <section aria-labelledby="paths-heading">
        <Wrap className="flex flex-col gap-3.5 pb-6 pt-6 md:gap-5 md:pb-10 md:pt-14">
          <h2 id="paths-heading" className="font-display text-2xl font-extrabold md:text-[30px]">What brings you here?</h2>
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
                <span className={cn(ACTION, 'col-start-2 mt-2 justify-self-start md:mt-auto', highlight && 'bg-brand-teal text-white')}>{action} →</span>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="source-heading">
        <Wrap className="pb-6 md:pb-10">
          <div className="reveal flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-teal-dark p-6 text-white md:flex-row md:items-center md:p-8">
            <div className="flex max-w-[680px] flex-col gap-2">
              <Eyebrow className="text-brand-gold-light">New: Healths.ng Source</Eyebrow>
              <h2 id="source-heading" className="font-display text-[22px] font-extrabold leading-tight md:text-[28px]">Looking for lab equipment, supplies or someone to do a repair?</h2>
              <p className="leading-relaxed text-white/90">Tell us what you need. It costs nothing to ask, and when we list a supplier you can see what we checked.</p>
            </div>
            <div className="cta-row">
              <ButtonLink href="/source/request" variant="gold">Request help</ButtonLink>
              <ButtonLink href="/source" variant="outlineWhite">How it works</ButtonLink>
            </div>
          </div>
        </Wrap>
      </section>

      {reviewers.length > 0 && (
        <section className="bg-brand-teal-50" aria-label="Our reviewers">
          <Wrap className="flex flex-wrap items-center justify-between gap-5 py-7">
            <p className="flex items-center gap-3.5 text-[17px] font-bold text-brand-teal-dark">
              <ShieldCheck size={24} className="shrink-0" aria-hidden="true" />
              When a professional reviews an article, we show their name.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {reviewers.map((r) => (
                <span key={r.slug} className="rounded-full bg-white px-3.5 py-2 text-sm font-bold">
                  {r.name}{r.credential && `, ${r.credential}`}
                </span>
              ))}
              <Link href="/about#reviewers" className={`${ACTION} py-2`}>Our reviewers and editorial policy</Link>
            </div>
          </Wrap>
        </section>
      )}

      {articles.length > 0 && (
        <section aria-labelledby="latest-heading">
          <Wrap className={cn(SECTION, 'flex flex-col gap-4 md:gap-8')}>
            <div className="flex items-center justify-between gap-3">
              <h2 id="latest-heading" className={H2}>Latest health articles</h2>
              <Link href="/articles" className={cn(ACTION, 'shrink-0 self-center')}>View all<span className="sr-only"> articles</span> →</Link>
            </div>
            <nav aria-label="Article topics">
              <ul className="flex flex-wrap gap-2 md:grid md:grid-cols-3 md:gap-2.5 lg:grid-cols-5">
                {categories.map(({ value, label }) => {
                  const Icon = topicIcons[value] ?? BookOpen
                  const count = all.filter((a) => a.category === value).length
                  return (
                    <li key={value}>
                      <Link href={`/articles?category=${value}`} className="flex h-full min-h-10 items-center gap-2 rounded-full bg-brand-teal-50 py-1 pl-1 pr-3 md:gap-2.5 transition-[background-color,scale] duration-150 hover:bg-[#d4ecec] active:scale-[0.97] md:rounded-2xl md:p-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-teal md:size-10 md:rounded-xl">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="flex items-baseline gap-1.5 leading-tight md:block">
                          <b className="text-[13px] md:block md:text-sm">{label}</b>
                          <span className="text-xs text-brand-slate">{count}<span className="max-md:sr-only"> {count === 1 ? 'article' : 'articles'}</span></span>
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="swipe reveal gap-4 md:grid md:grid-cols-3 md:gap-6">
              {articles.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
            </div>
          </Wrap>
        </section>
      )}

      <section className="bg-brand-off-white" aria-labelledby="pros-heading">
        <Wrap className={cn(SECTION, 'grid items-center gap-4 md:grid-cols-2 md:gap-14')}>
          {spotlight?.portrait ? (
            <div className="relative h-64 overflow-hidden rounded-2xl md:h-[380px]">
              <Image src={spotlight.portrait} alt={spotlight.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 560px" />
            </div>
          ) : (
            <Scene person="scientist" icons={[Star, BadgeCheck]} says="Can people find my work?" className="max-w-[240px] sm:max-w-[340px] md:max-w-[400px]" />
          )}
          <div className="flex max-w-[720px] flex-col gap-3.5 md:gap-5">
            <Eyebrow>For health professionals</Eyebrow>
            <h2 id="pros-heading" className={H2}>Make your work easier to find</h2>
            <p className="text-[17px] leading-relaxed text-brand-slate md:text-lg">
              Apply for a Spotlight profile, or join our training to improve your LinkedIn and research profiles.
            </p>
            {spotlight && (
              <Link href={`/spotlights/${spotlight.slug}`} className="flex flex-col gap-1.5 rounded-xl border bg-white p-5 hover:border-brand-teal">
                <span className="text-xs font-bold tracking-[0.08em] text-brand-teal">LATEST SPOTLIGHT{spotlight.sponsored && ' · SPONSORED'}</span>
                <span className="font-display text-xl font-bold">{[spotlight.name, spotlight.specialty].filter(Boolean).join(', ')}</span>
                {spotlight.oneLine && <span className="text-[15px] text-brand-slate">{spotlight.oneLine}</span>}
              </Link>
            )}
            <div className="cta-row">
              <ButtonLink href="/get-featured" variant="gold">Get featured</ButtonLink>
              <ButtonLink href="/spotlights" variant="outline">{spotlight ? 'Read Spotlights' : 'About Spotlights'}</ButtonLink>
            </div>
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="services-heading">
        <Wrap className={cn(SECTION, 'flex flex-col gap-5 md:gap-8')}>
          <div className="flex max-w-[720px] flex-col gap-2.5">
            <Eyebrow>Healths.ng Services</Eyebrow>
            <h2 id="services-heading" className={H2}>Websites, content and training for health organisations</h2>
            <p className="text-[17px] leading-relaxed text-brand-slate md:text-lg">
              We publish health articles ourselves. We also build websites and run training for hospitals, laboratories, researchers and associations.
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
              <h3 className="text-[22px] font-bold leading-tight md:text-[26px]">Not sure what you need? Start with a free Digital Presence Review.</h3>
              <p className="leading-relaxed text-white/90">
                We look at your Google listing, website and social pages, and whether people can see a reason to trust you. You get a one-page plan in 2 business days.
              </p>
            </div>
            <div className="cta-row">
              <ButtonLink href="/free-review" variant="gold">Get my free review</ButtonLink>
              <ButtonLink href="/services" variant="outlineWhite">See services and pricing</ButtonLink>
            </div>
          </div>
        </Wrap>
      </section>

      <section className="bg-brand-charcoal text-white" aria-labelledby="work-heading">
        <Wrap className={cn(SECTION, 'flex flex-col gap-5 md:gap-8')}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="work-heading" className={H2}>Our work</h2>
            <Link href="/success-stories" className="inline-flex min-h-11 items-center self-start rounded-full border border-brand-gold/60 px-4 text-sm font-bold text-brand-gold">See the case study</Link>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,640px)_1fr]">
          <Link href="/success-stories" className="reveal flex flex-col gap-3 rounded-2xl bg-brand-charcoal-light p-7 md:p-8">
            <span className="text-xs font-bold tracking-[0.08em] text-brand-gold">CONFERENCE PLATFORM</span>
            <span className="font-display text-[22px] font-bold leading-tight md:text-[26px]">{ASM.name}</span>
            <span className="leading-relaxed text-[#d4d4e0]">
              We designed, built, hosted and launched the website for the first ASM Nigeria Conference in Abuja, as its Digital Media Partner.
            </span>
            <span className="font-bold text-brand-gold">Read the case study</span>
          </Link>
          <Scene person="doctor" icons={[Monitor, Landmark]} says="The programme is online!" />
          </div>
        </Wrap>
      </section>

      {(settings.founderNote || settings.founderPhoto) && (
        <section aria-label="The founder">
          <div className="mx-auto grid max-w-[1000px] items-center gap-8 px-5 py-14 md:grid-cols-[200px_1fr] md:gap-10 md:px-8 md:py-24">
            <div className="relative h-60 w-[200px] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-teal to-brand-green">
              {settings.founderPhoto && <Image src={settings.founderPhoto} alt="Ekene Hillary" fill className="object-cover" sizes="200px" />}
            </div>
            <div className="flex flex-col gap-3.5">
              <Eyebrow>{settings.founderNote ? 'A note from the founder' : 'Meet the founder'}</Eyebrow>
              <p className="font-display text-[22px] font-bold leading-snug md:text-[26px]">
                {settings.founderNote ?? 'Over ten years in digital health. Built Uloogwu Health, which helped patients and health professionals connect faster during COVID-19.'}
              </p>
              <p className="text-[15px] text-brand-slate">
                <b className="text-brand-charcoal">Ekene Hillary</b> · Founder, Healths.ng Media Limited
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="bg-brand-off-white" aria-labelledby="standards-heading">
        <Wrap className={cn(SECTION, 'flex flex-col gap-5 md:gap-8')}>
          <div className="flex max-w-[720px] flex-col gap-2.5">
            <Eyebrow>Our standards</Eyebrow>
            <h2 id="standards-heading" className={H2}>How we work</h2>
          </div>
          <ul className="reveal-group grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {standards.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4 rounded-2xl border bg-white p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal-50 text-brand-teal">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <b className="leading-snug">{title}</b>
                  <span className="break-words text-sm leading-normal text-brand-slate">{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/about#editorial-policy" className={ACTION}>Read our editorial policy →</Link>
        </Wrap>
      </section>

      <section aria-labelledby="faq-heading">
        <div className={cn('mx-auto flex max-w-[880px] flex-col gap-6 px-5 md:px-8', SECTION)}>
          <h2 id="faq-heading" className={H2}>Frequently asked questions</h2>
          <div className="flex flex-col gap-3">
            {faqs.map(({ q, a }) => (
              <details key={q} name="faq" className="group rounded-2xl border bg-white open:border-brand-teal">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown size={20} className="shrink-0 text-brand-teal transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-brand-slate">{a}</p>
              </details>
            ))}
          </div>
          <p className="text-brand-slate">
            Still have a question? <Link href="/contact" className={TEXT_LINK}>Contact us</Link>.
          </p>
        </div>
      </section>

      <InstallApp />

      <NewsletterSection />
    </>
  )
}

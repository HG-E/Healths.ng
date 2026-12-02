import type { Metadata } from 'next'
import { ImageIcon, Mail, Megaphone, Newspaper, PenLine, Share } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Health Media & Content Creation',
  description: 'Professional health articles, awareness campaigns, infographics, and email newsletters for healthcare organizations in Nigeria.',
  path: '/services/health-media-content',
})

const features = [
  { icon: PenLine, title: 'Health Blog Articles & Copywriting', description: 'Search-friendly articles in plain language, with sources, that help your audience understand.' },
  { icon: Megaphone, title: 'Awareness Campaign Content', description: 'Campaigns around health days, seasonal health issues and public health priorities, designed to prompt action.' },
  { icon: ImageIcon, title: 'Infographics & Educational Materials', description: 'Clear infographics that simplify health information for patients, students and the public.' },
  { icon: Share, title: 'Social Media Health Content', description: 'Consistent content calendars with health posts, tips and stories.' },
  { icon: Mail, title: 'Email Newsletters', description: 'Regular newsletters that keep patients, subscribers and partners informed.' },
  { icon: Newspaper, title: 'Press Releases & Media Outreach', description: 'Prepare and pitch your health news, research and announcements to media outlets.' },
]

const audience = ['Health NGOs and public health organizations', 'Hospitals and clinics with online presence', 'Health startups and digital health companies', 'Research institutions and universities', 'Pharmaceutical and medical device companies', 'Individual health professionals and bloggers']

export default function HealthMediaPage() {
  return (
    <ServicePage
      title={"Health Media & Content"}
      heroIcon={Newspaper}
      intro={"Health articles, awareness campaigns, infographics and newsletters, written in plain language."}
      primaryCta={{ label: "Discuss Your Content", whatsappMessage: "Hello Healths.ng, I would like pricing for health media and content services." }}
      secondaryCta={{ label: "Read our articles", href: "/articles" }}
      featuresTitle={"What We Create"}
      features={features}
      audienceTitle={"For Organisations With Something to Explain"}
      audience={audience}
      closingTitle={"Tell Your Health Story"}
      closingSubtitle={"Tell us who you need to reach and what they should understand."}
    />
  )
}

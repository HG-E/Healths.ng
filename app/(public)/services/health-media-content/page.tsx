import type { Metadata } from 'next'
import { ImageIcon, Mail, Megaphone, Newspaper, PenLine, Share } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Health content writing',
  description: 'Health articles, awareness campaigns, infographics and email newsletters for healthcare organisations in Nigeria.',
  path: '/services/health-media-content',
})

const features = [
  { icon: PenLine, title: 'Articles and copywriting', description: 'Articles in simple English, with sources, written so people can find them on Google.' },
  { icon: Megaphone, title: 'Awareness campaigns', description: 'Campaigns around health days, seasonal health issues and public health priorities, written to get people to act.' },
  { icon: ImageIcon, title: 'Infographics and teaching materials', description: 'Pictures and charts that explain health information to patients, students and the public.' },
  { icon: Share, title: 'Social media posts', description: 'A posting schedule with health tips and stories.' },
  { icon: Mail, title: 'Email newsletters', description: 'Regular newsletters that keep patients, subscribers and partners informed.' },
  { icon: Newspaper, title: 'Press releases', description: 'Prepare and pitch your health news, research and announcements to media outlets.' },
]

const audience = ['Health NGOs and public health organisations', 'Hospitals and clinics with online presence', 'Health startups and digital health companies', 'Research institutions and universities', 'Pharmaceutical and medical device companies', 'Individual health professionals and bloggers']

export default function HealthMediaPage() {
  return (
    <ServicePage
      title={"Health content"}
      heroIcon={Newspaper}
      intro={"Health articles, campaigns, infographics and newsletters in simple English."}
      primaryCta={{ label: "Talk to us about your content", whatsappMessage: "Hello Healths.ng, I would like pricing for health media and content services." }}
      secondaryCta={{ label: "Read our articles", href: "/articles" }}
      featuresTitle={"What we write and design"}
      features={features}
      audienceTitle={"Who this is for"}
      audience={audience}
      closingTitle={"What do you need written?"}
      closingSubtitle={"Tell us who you need to reach and what they should understand."}
    />
  )
}

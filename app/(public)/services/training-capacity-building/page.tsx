import type { Metadata } from 'next'
import { GraduationCap, Laptop, Network, TrendingUp, Users, Video } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Training & Capacity Building',
  description: 'Digital literacy, LinkedIn branding, research visibility, and healthcare marketing training for health professionals in Nigeria.',
  path: '/services/training-capacity-building',
})

const features = [
  { icon: Laptop, title: 'Digital Literacy for Healthcare Workers', description: 'Practical workshops on using digital tools effectively, from telemedicine to social media to productivity apps. Online and in-person options available.' },
  { icon: TrendingUp, title: 'Research Visibility & Publication', description: 'Learn how to amplify your research, build a scholarly profile, use ResearchGate and Google Scholar effectively, and write for health media.' },
  { icon: Network, title: 'LinkedIn & Personal Branding', description: 'Build a powerful LinkedIn profile, create thought leadership content, and grow your professional network as a health professional.' },
  { icon: Video, title: 'Healthcare Marketing Training', description: 'Learn how to market your health practice and build a recognisable healthcare brand.' },
  { icon: Users, title: 'Organizational Capacity Building', description: 'Tailored workshops for health organizations on digital transformation, staff training, and implementing digital tools across departments.' },
  { icon: GraduationCap, title: 'Custom Training Programs', description: 'We design bespoke training programs for universities, hospitals, and health organizations based on their specific learning objectives.' },
]

const audience = ['Medical doctors, nurses, and pharmacists', 'Early and mid-career health professionals', 'Healthcare students and interns', 'Health department staff', 'Hospital and clinic administrators', 'Health researchers and academics']

export default function TrainingServicePage() {
  return (
    <ServicePage
      title={"Training & Capacity Building"}
      heroIcon={GraduationCap}
      intro={"Practical training that gives healthcare professionals and teams the digital, visibility and communication skills they use at work."}
      primaryCta={{ label: "Ask About Training", whatsappMessage: "Hello Healths.ng, I would like pricing for training for my team or institution." }}
      secondaryCta={{ label: "See the cohorts", href: "/training" }}
      featuresTitle={"What We Teach"}
      features={features}
      audienceTitle={"For Healthcare Professionals at Every Stage"}
      audience={audience}
      closingTitle={"Train Yourself or Your Team"}
      closingSubtitle={"Tell us your role, team size and goals."}
    />
  )
}

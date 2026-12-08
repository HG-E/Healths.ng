import type { Metadata } from 'next'
import { GraduationCap, Laptop, Network, TrendingUp, Users, Video } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Training for health professionals',
  description: 'Digital literacy, LinkedIn branding, research visibility, and healthcare marketing training for health professionals in Nigeria.',
  path: '/services/training-capacity-building',
})

const features = [
  { icon: Laptop, title: 'Digital skills for healthcare workers', description: 'Practical workshops on telemedicine, social media and everyday work apps. Online and in-person options available.' },
  { icon: TrendingUp, title: 'Getting your research seen', description: 'Learn to set up your research profiles on ResearchGate and Google Scholar, and to write for health media.' },
  { icon: Network, title: 'LinkedIn for health professionals', description: 'Improve your profile, learn what to post and meet more people in your field.' },
  { icon: Video, title: 'Marketing your practice', description: 'Learn how to tell people about your practice so that they remember it.' },
  { icon: Users, title: 'Training for organisations', description: 'Workshops that help your departments start using digital tools.' },
  { icon: GraduationCap, title: 'A course built for you', description: 'We plan a course around what your university, hospital or organisation needs to learn.' },
]

const audience = ['Medical doctors, nurses, and pharmacists', 'Early and mid-career health professionals', 'Healthcare students and interns', 'Health department staff', 'Hospital and clinic administrators', 'Health researchers and academics']

export default function TrainingServicePage() {
  return (
    <ServicePage
      title={"Training for health professionals"}
      heroIcon={GraduationCap}
      intro={"Practical training in digital and communication skills that healthcare staff can use at work."}
      primaryCta={{ label: "Ask about training", whatsappMessage: "Hello Healths.ng, I would like pricing for training for my team or institution." }}
      secondaryCta={{ label: "See the courses", href: "/training" }}
      featuresTitle={"What we teach"}
      features={features}
      audienceTitle={"Who this is for"}
      audience={audience}
      closingTitle={"Training for you or your team"}
      closingSubtitle={"Tell us your role, team size and goals."}
    />
  )
}

import type { Metadata } from 'next'
import { Compass, Layers, Megaphone, Mic, Target, UserCircle } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Brand & Media Consulting',
  description: 'Help for healthcare professionals and organisations in Nigeria to decide what to be known for, plan campaigns and build a name.',
  path: '/services/brand-media-consulting',
})

const features = [
  { icon: Compass, title: 'What you want to be known for', description: 'We work out what makes you different and how to say it the same way everywhere.' },
  { icon: Layers, title: 'A plan for being seen', description: 'Which platforms to use first, what to post and how to tell whether it is working.' },
  { icon: Target, title: 'Campaigns', description: 'We plan your health campaign, produce it, share it and report what happened.' },
  { icon: UserCircle, title: 'Your name as a professional', description: 'Help for doctors, nurses and pharmacists to present their expertise clearly and consistently.' },
  { icon: Mic, title: 'Media and PR', description: 'Prepare and pitch your expertise and research to Nigerian media and health publications.' },
  { icon: Megaphone, title: 'Speaking and writing as an expert', description: 'We help you prepare for talks, podcasts, guest articles and conferences.' },
]

const audience = ['Senior doctors and specialist physicians', 'Healthcare business owners and founders', 'Pharmaceutical and biotech companies', 'Health NGOs and advocacy organisations', 'Hospital and clinic groups', 'Health academics and researchers building public profiles']

export default function BrandConsultingPage() {
  return (
    <ServicePage
      title={"Brand & Media Consulting"}
      heroIcon={Megaphone}
      intro={"Help with deciding what you want to be known for, and how to say it."}
      primaryCta={{ label: "Ask about consulting", whatsappMessage: "Hello Healths.ng, I would like to discuss brand and media consulting." }}
      secondaryCta={{ label: "Book a strategy call", href: "/contact#booking" }}
      featuresTitle={"How we help"}
      features={features}
      audienceTitle={"Who this is for"}
      audience={audience}
      closingTitle={"Want to be better known in health?"}
      closingSubtitle={"Start with a short conversation about where you are now."}
    />
  )
}

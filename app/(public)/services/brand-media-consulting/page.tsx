import type { Metadata } from 'next'
import { Compass, Layers, Megaphone, Mic, Target, UserCircle } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Brand & Media Consulting',
  description: 'Strategic health brand positioning, visibility strategy, campaign planning, and personal branding for healthcare professionals and organizations in Nigeria.',
  path: '/services/brand-media-consulting',
})

const features = [
  { icon: Compass, title: 'Health Brand Positioning Strategy', description: 'Define what makes your health brand unique and how to communicate your value proposition clearly and consistently across all channels.' },
  { icon: Layers, title: 'Visibility & Content Strategy', description: 'A comprehensive roadmap for building your digital presence, which platforms to prioritize, what content to create, and how to measure success.' },
  { icon: Target, title: 'Campaign Planning & Execution', description: 'End-to-end management of health campaigns, from concept and creative to distribution and results analysis.' },
  { icon: UserCircle, title: 'Personal Branding for Health Professionals', description: 'Help for doctors, nurses and pharmacists to present their expertise clearly and consistently.' },
  { icon: Mic, title: 'Media Relations & PR', description: 'Prepare and pitch your expertise and research to Nigerian media and health publications.' },
  { icon: Megaphone, title: 'Thought Leadership Development', description: 'Develop your voice as a health expert, speaking opportunities, podcast appearances, guest articles, and conference positioning.' },
]

const audience = ['Senior doctors and specialist physicians', 'Healthcare entrepreneurs and founders', 'Pharmaceutical and biotech companies', 'Health NGOs and advocacy organizations', 'Hospital and clinic groups', 'Health academics and researchers building public profiles']

export default function BrandConsultingPage() {
  return (
    <ServicePage
      title={"Brand & Media Consulting"}
      heroIcon={Megaphone}
      intro={"Strategic help to define, position and communicate your health brand."}
      primaryCta={{ label: "Ask About Consulting", whatsappMessage: "Hello Healths.ng, I would like to discuss brand and media consulting." }}
      secondaryCta={{ label: "Book a strategy call", href: "/contact#booking" }}
      featuresTitle={"How We Help"}
      features={features}
      audienceTitle={"For Professionals and Organisations Building a Name"}
      audience={audience}
      closingTitle={"Build a Health Brand People Recognise"}
      closingSubtitle={"Start with a short conversation about where you are now."}
    />
  )
}

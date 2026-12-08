import type { Metadata } from 'next'
import { BarChart2, Calendar, Globe, MapPin, Monitor, Share2 } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Healthcare websites',
  description: 'Websites, Google listings, social media and online adverts for clinics, hospitals and health professionals in Nigeria.',
  path: '/services/healthcare-digital-transformation',
})

const features = [
  { icon: Globe, title: 'Website design', description: 'Websites for clinics, hospitals and practices that work well on phones, are easy for patients to use and can be found on Google.' },
  { icon: MapPin, title: 'Google Business Profile', description: 'We set up and improve your profile, so patients searching nearby can find you.' },
  { icon: Share2, title: 'Social media', description: 'Regular posts on Facebook, Instagram and LinkedIn that keep patients informed.' },
  { icon: BarChart2, title: 'Online adverts', description: 'Google and Facebook adverts shown to people who may need your services.' },
  { icon: Calendar, title: 'Online appointment booking', description: 'Add online booking to your website so patients can request appointments.' },
  { icon: Monitor, title: 'Search results', description: 'Work on your pages and listings so people searching in your area can find you.' },
]

const audience = [
  'Private clinics and specialist practices',
  'Hospitals and health centres',
  'Pharmacies and pharmaceutical companies',
  'Dental, eye care, and specialist clinics',
  'Individual doctors, nurses, and health professionals',
  'Health NGOs and public health organisations',
]

export default function HealthcareDigitalPage() {
  return (
    <ServicePage
      title={"Healthcare websites"}
      heroIcon={Monitor}
      intro={"We build websites for hospitals, clinics, laboratories and healthcare businesses, and help people find them online."}
      primaryCta={{ label: "Talk to us about your website", whatsappMessage: "Hello Healths.ng, I would like pricing for a healthcare website and digital presence project." }}
      secondaryCta={{ label: "Get a free review", href: "/free-review" }}
      featuresTitle={"What we can set up for you"}
      features={features}
      audienceTitle={"Who this is for"}
      audience={audience}
      closingTitle={"Do you want people to find you online?"}
      closingSubtitle={"Start with a free review of how you look online, or book a short call."}
    />
  )
}

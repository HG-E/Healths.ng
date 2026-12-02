import type { Metadata } from 'next'
import { BarChart2, Calendar, Globe, MapPin, Monitor, Share2 } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Healthcare Digital Presence',
  description: 'Professional websites, Google Business optimization, social media management, and digital marketing for clinics, hospitals, and health professionals in Nigeria.',
  path: '/services/healthcare-digital-transformation',
})

const features = [
  { icon: Globe, title: 'Website Design & Development', description: 'Professional, mobile-first websites built for clinics, hospitals, and health practices. SEO-optimized and patient-friendly.' },
  { icon: MapPin, title: 'Google My Business Optimization', description: 'Get found by patients searching for healthcare services near them. We set up and optimize your Google Business profile.' },
  { icon: Share2, title: 'Healthcare Social Media Management', description: 'Consistent, professional social media content that builds trust and grows your patient community on Facebook, Instagram, and LinkedIn.' },
  { icon: BarChart2, title: 'Digital Marketing Campaigns', description: 'Targeted Google and Facebook ads that help patients find your practice.' },
  { icon: Calendar, title: 'Online Appointment Booking', description: 'Add online booking to your website so patients can request appointments.' },
  { icon: Monitor, title: 'Healthcare SEO', description: 'Work on your pages and listings so people searching in your area can find you.' },
]

const audience = [
  'Private clinics and specialist practices',
  'Hospitals and health centers',
  'Pharmacies and pharmaceutical companies',
  'Dental, eye care, and specialist clinics',
  'Individual doctors, nurses, and health professionals',
  'Health NGOs and public health organizations',
]

export default function HealthcareDigitalPage() {
  return (
    <ServicePage
      title={"Healthcare Digital Presence"}
      heroIcon={Monitor}
      intro={"Websites and online visibility for hospitals, clinics, laboratories and healthcare businesses, built by people who understand healthcare."}
      primaryCta={{ label: "Discuss Your Digital Presence", whatsappMessage: "Hello Healths.ng, I would like pricing for a healthcare website and digital presence project." }}
      secondaryCta={{ label: "Get a free review", href: "/free-review" }}
      featuresTitle={"A Complete Digital Presence for Your Healthcare Practice"}
      features={features}
      audienceTitle={"Built for Healthcare Organisations"}
      audience={audience}
      closingTitle={"Ready to Be Found Online?"}
      closingSubtitle={"Start with a free review of how you look online, or book a short call."}
    />
  )
}

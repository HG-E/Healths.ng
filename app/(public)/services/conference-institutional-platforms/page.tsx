import type { Metadata } from 'next'
import { Landmark, CalendarDays, Users, Megaphone, Server, LifeBuoy, FileText } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Conference & Institutional Digital Platforms',
  description:
    'Conference websites, association and institutional websites, event information platforms and technical support for scientific and professional organisations in Nigeria.',
  path: '/services/conference-institutional-platforms',
})

export default function ConferencePlatformsPage() {
  return (
    <ServicePage
      title="Conference & Institutional Digital Platforms"
      heroIcon={Landmark}
      intro="A reliable digital home for your conference, association or institution: programme, speakers, registration, announcements and updates in one accessible place."
      primaryCta={{
        label: 'Plan Your Conference Website',
        whatsappMessage: 'Hello Healths.ng, I would like to discuss a conference or institutional website.',
      }}
      featuresTitle="Digital Infrastructure for Events and Organisations"
      features={[
        { icon: CalendarDays, title: 'Conference Websites', description: 'Event details, programme, speakers, abstracts, registration information and announcements, clearly organised.' },
        { icon: Users, title: 'Association & Society Websites', description: 'Organisation websites with membership information, events, resources and news for professional bodies and scientific societies.' },
        { icon: FileText, title: 'Event Information Platforms', description: 'Clear pages for venues, accommodation, FAQs and contacts so participants can find answers without chasing your team.' },
        { icon: Server, title: 'Hosting & Deployment', description: 'We set up reliable hosting and take the site live, so your organising team can focus on the event.' },
        { icon: LifeBuoy, title: 'Technical Support', description: 'Ongoing technical support and updates before, during and after your event.' },
        { icon: Megaphone, title: 'Digital Communication', description: 'Announcements, graphics and online communication that keep your community informed and engaged.' },
      ]}
      audienceTitle="For Conferences, Associations and Institutions"
      audience={[
        'Scientific and medical conferences and symposia',
        'Professional associations and scientific societies',
        'Universities, departments and research groups',
        'Workshops, summits and professional events',
        'Health NGOs and institutional programmes',
      ]}
      proof={{
        title: 'ASM Nigeria Conference 2026',
        body: 'We served as Digital Media Partner for the maiden ASM Nigeria Conference in Abuja, delivering website design, development, hosting, deployment and technical support.',
        href: '/success-stories',
        linkLabel: 'Read the case study',
      }}
      closingTitle="Planning a Conference or Institutional Platform?"
      closingSubtitle="Tell us about your event or organisation and we will recommend the right digital platform."
    />
  )
}

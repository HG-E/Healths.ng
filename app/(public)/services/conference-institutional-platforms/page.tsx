import type { Metadata } from 'next'
import { Landmark, CalendarDays, Users, Megaphone, Server, LifeBuoy, FileText } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Conference and institution websites',
  description:
    'Conference websites, association and institutional websites, event information platforms and technical support for scientific and professional organisations in Nigeria.',
  path: '/services/conference-institutional-platforms',
})

export default function ConferencePlatformsPage() {
  return (
    <ServicePage
      title="Conference and institution websites"
      heroIcon={Landmark}
      intro="One website for your conference, association or institution, with the programme, speakers, registration and updates."
      primaryCta={{
        label: 'Plan your conference website',
        whatsappMessage: 'Hello Healths.ng, I would like to discuss a conference or institutional website.',
      }}
      featuresTitle="What we build and look after"
      features={[
        { icon: CalendarDays, title: 'Conference websites', description: 'Event details, programme, speakers, abstracts, registration information and announcements, clearly organised.' },
        { icon: Users, title: 'Association and society websites', description: 'Organisation websites with membership information, events, resources and news for professional bodies and scientific societies.' },
        { icon: FileText, title: 'Information for participants', description: 'Clear pages for venues, accommodation, FAQs and contacts so participants can find answers without chasing your team.' },
        { icon: Server, title: 'Hosting & Deployment', description: 'We set up reliable hosting and take the site live, so your organising team can focus on the event.' },
        { icon: LifeBuoy, title: 'Technical support', description: 'Ongoing technical support and updates before, during and after your event.' },
        { icon: Megaphone, title: 'Announcements and graphics', description: 'Announcements, graphics and online messages that keep your members up to date.' },
      ]}
      audienceTitle="Who this is for"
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
      closingTitle="Planning a conference or a new website?"
      closingSubtitle="Tell us about your event or organisation and we will suggest what you need."
    />
  )
}

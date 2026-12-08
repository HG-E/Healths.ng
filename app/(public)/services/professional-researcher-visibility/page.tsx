import type { Metadata } from 'next'
import { GraduationCap, BadgeCheck, Fingerprint, Globe, Search, PenLine, Presentation } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Professional and research profiles',
  description:
    'LinkedIn, ORCID, research profiles and personal websites that help Nigerian researchers, academics and healthcare professionals be discovered online.',
  path: '/services/professional-researcher-visibility',
})

export default function ProfessionalVisibilityPage() {
  return (
    <ServicePage
      title="Professional and research profiles"
      heroIcon={GraduationCap}
      intro="We help researchers, academics and healthcare professionals set up profiles that are accurate, linked together and easy to find."
      primaryCta={{
        label: 'Improve your profiles',
        whatsappMessage: 'Hello Healths.ng, I would like to improve my professional and research visibility.',
      }}
      featuresTitle="What we can do for you"
      features={[
        { icon: BadgeCheck, title: 'Your LinkedIn profile', description: 'A clear profile that shows what you know, where you have worked and what you have done.' },
        { icon: Fingerprint, title: 'ORCID and research profiles', description: 'Set up and connect ORCID, Google Scholar and other research profiles so your publications are easy to find.' },
        { icon: Globe, title: 'A personal website', description: 'One place for your work, publications, services and contact details.' },
        { icon: Search, title: 'A plan for your name', description: 'A practical plan for how your name and work appear when people search for you.' },
        { icon: PenLine, title: 'Explaining your research', description: 'We turn your research into articles, summaries and graphics that more people can follow.' },
        { icon: Presentation, title: 'Training', description: 'Hands-on training for you or your team on building and maintaining a professional online presence.' },
      ]}
      audienceTitle="Who this is for"
      audience={[
        'Researchers and scientists',
        'Lecturers and academics',
        'Doctors, nurses, pharmacists and other clinicians',
        'Consultants and specialists',
        'Early-career professionals building their name',
      ]}
      closingTitle="What shows up when someone searches your name?"
      closingSubtitle="Start with a short conversation about where you are and where you want to be seen."
    />
  )
}

import type { Metadata } from 'next'
import { GraduationCap, BadgeCheck, Fingerprint, Globe, Search, PenLine, Presentation } from 'lucide-react'
import { ServicePage } from '@/components/sections/ServicePage'
import { buildMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Professional & Researcher Visibility',
  description:
    'LinkedIn, ORCID, research profiles and personal websites that help Nigerian researchers, academics and healthcare professionals be discovered online.',
  path: '/services/professional-researcher-visibility',
})

export default function ProfessionalVisibilityPage() {
  return (
    <ServicePage
      title="Professional & Researcher Visibility"
      heroIcon={GraduationCap}
      intro="Your expertise should not be invisible online. We help researchers, academics and healthcare professionals build a connected, credible digital identity."
      primaryCta={{
        label: 'Improve Your Professional Visibility',
        whatsappMessage: 'Hello Healths.ng, I would like to improve my professional and research visibility.',
      }}
      featuresTitle="A Digital Identity Bigger Than Your CV"
      features={[
        { icon: BadgeCheck, title: 'LinkedIn Optimisation', description: 'A clear, credible profile that presents your expertise, experience and achievements to the right audience.' },
        { icon: Fingerprint, title: 'ORCID & Research Profiles', description: 'Set up and connect ORCID, Google Scholar and other research profiles so your publications are easy to find.' },
        { icon: Globe, title: 'Personal & Professional Websites', description: 'A professional digital home for your work, publications, services and contact details.' },
        { icon: Search, title: 'Visibility Strategy', description: 'A practical plan for how your name and work appear when people search for you.' },
        { icon: PenLine, title: 'Research Communication', description: 'Turn research and expertise into accessible articles, summaries and visual communication.' },
        { icon: Presentation, title: 'Visibility Training', description: 'Hands-on training for you or your team on building and maintaining a professional online presence.' },
      ]}
      audienceTitle="For Professionals Whose Expertise Deserves to Be Found"
      audience={[
        'Researchers and scientists',
        'Lecturers and academics',
        'Doctors, nurses, pharmacists and other clinicians',
        'Consultants and specialists',
        'Early-career professionals building their name',
      ]}
      closingTitle="If Someone Searches Your Name Today, What Do They Find?"
      closingSubtitle="Start with a short conversation about where you are and where you want to be seen."
    />
  )
}

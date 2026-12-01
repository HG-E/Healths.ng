import { Monitor, GraduationCap, Landmark, Newspaper, Presentation } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ServiceCard } from '@/components/shared/ServiceCard'

const services = [
  {
    icon: <Monitor size={22} />,
    title: 'Healthcare Digital Presence',
    description:
      'Websites, Google Business and online visibility for hospitals, clinics, laboratories and healthcare businesses.',
    href: '/services/healthcare-digital-transformation',
    color: 'teal' as const,
  },
  {
    icon: <GraduationCap size={22} />,
    title: 'Professional & Researcher Visibility',
    description:
      'LinkedIn, ORCID, research profiles and personal websites that make your expertise easy to discover.',
    href: '/services/professional-researcher-visibility',
    color: 'green' as const,
  },
  {
    icon: <Landmark size={22} />,
    title: 'Conference & Institutional Platforms',
    description:
      'Conference and association websites, event information platforms and technical support.',
    href: '/services/conference-institutional-platforms',
    color: 'gold' as const,
  },
  {
    icon: <Newspaper size={22} />,
    title: 'Health Media & Communication',
    description:
      'Health articles, awareness campaigns, educational graphics and digital storytelling.',
    href: '/services/health-media-content',
    color: 'teal' as const,
  },
  {
    icon: <Presentation size={22} />,
    title: 'Training & Capacity Building',
    description:
      'Digital skills, AI productivity, visibility and research communication for professionals and teams.',
    href: '/services/training-capacity-building',
    color: 'green' as const,
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 bg-brand-warm-gray" aria-labelledby="services-heading">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <SectionHeading
          id="services-heading"
          label="What We Do"
          title="Five Ways We Strengthen Healthcare and Scientific Communities Online"
          subtitle="From websites and visibility to health media and training, practical digital support for healthcare organisations, researchers and institutions."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service) => (
            <ServiceCard key={service.href} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}

import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { AudienceSection } from '@/components/sections/AudienceSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { FeaturedProjectSection } from '@/components/sections/FeaturedProjectSection'
import { ArticlesSection } from '@/components/sections/ArticlesSection'
import { WhyUsSection } from '@/components/sections/WhyUsSection'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'Healths.ng Media Limited | Health Media, Digital Visibility & Healthcare Transformation',
  description:
    'We help healthcare organisations, professionals, researchers and institutions in Nigeria communicate better, build visibility and strengthen their digital presence.',
  openGraph: {
    title: 'Healths.ng Media Limited',
    description: 'Health Media · Digital Visibility · Healthcare Transformation',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AudienceSection />
      <ServicesSection />
      <FeaturedProjectSection />
      <WhyUsSection />
      <ArticlesSection />
      <CTASection />
      <NewsletterSection />
    </>
  )
}

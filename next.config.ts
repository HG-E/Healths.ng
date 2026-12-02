import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },
  // Old WordPress URLs (pre-2024 site) so existing links and search results keep working.
  async redirects() {
    return [
      { source: '/a-day-in-the-life-of-a-pediatric-nurse-living-in-nigeria', destination: '/articles', permanent: true },
      { source: '/balancing-work-and-family-life-as-a-nurse', destination: '/articles', permanent: true },
      { source: '/common-eye-conditions-in-nigeria-and-how-to-treat-them-in-2023', destination: '/articles/common-eye-conditions-in-nigeria-and-how-to-treat-them-in-2023', permanent: true },
      { source: '/developing-leadership-skills-as-a-nurse-in-2023', destination: '/articles', permanent: true },
      { source: '/getting-to-zero-can-radiography-help-eliminate-malaria-in-high-risk-areas', destination: '/articles', permanent: true },
      { source: '/happy-national-nurses-week-celebrating-the-heart-of-healthcare', destination: '/articles', permanent: true },
      { source: '/how-empathy-improves-your-mental-health-the-science-and-practice-of-compassion', destination: '/articles', permanent: true },
      { source: '/how-nutrition-affects-your-mental-health-the-best-and-worst-foods-for-your-mood', destination: '/articles', permanent: true },
      { source: '/how-technology-is-changing-the-nursing-profession', destination: '/articles', permanent: true },
      { source: '/how-to-choose-the-right-pharmacy-school-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/how-to-make-better-decisions-with-mindfulness-a-step-by-step-guide', destination: '/articles', permanent: true },
      { source: '/how-to-set-healthy-boundaries-for-your-mental-health-tips-and-examples', destination: '/articles', permanent: true },
      { source: '/how-to-start-a-successful-pharmacy-business-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/nursing-with-heart-the-importance-of-compassion-in-patient-care', destination: '/articles', permanent: true },
      { source: '/radiation-safety-and-regulation-in-nigeria', destination: '/articles', permanent: true },
      { source: '/radiography-and-telemedicine-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/radiography-education-and-training-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/strategies-for-effective-time-management-in-nursing-for-nigerians', destination: '/articles', permanent: true },
      { source: '/the-convergence-of-radiography-and-malaria-prevention-what-you-need-to-know', destination: '/articles', permanent: true },
      { source: '/the-evolution-of-nursing-from-florence-nightingale-to-modern-day-nurses', destination: '/articles', permanent: true },
      { source: '/the-future-of-pharmacy-in-nigeria-innovations-and-trends', destination: '/articles', permanent: true },
      { source: '/the-impact-of-counterfeit-drugs-in-nigeria-healthcare-system-2023', destination: '/articles', permanent: true },
      { source: '/the-importance-of-regular-eye-exams-for-children-and-adults-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/the-most-common-nigeria-disease-and-their-medications-you-need-to-know-in-2023', destination: '/articles', permanent: true },
      { source: '/the-relationship-between-nutrition-and-eye-health-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/the-role-of-radiography-in-cancer-diagnosis-and-treatment-2023', destination: '/articles', permanent: true },
      { source: '/the-role-of-radiography-in-trauma-and-emergency-care', destination: '/articles', permanent: true },
      { source: '/the-state-of-pharmacy-in-nigeria-challenges-and-opportunities-in-2023', destination: '/articles', permanent: true },
      { source: '/the-state-of-radiography-practice-in-nigeria', destination: '/articles', permanent: true },
      { source: '/the-urgent-role-of-pharmacists-in-nigeria-healthcare-system-2023', destination: '/articles', permanent: true },
      { source: '/tips-for-maintaining-good-eye-health-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/understanding-and-managing-compassion-fatigue', destination: '/articles', permanent: true },
      { source: '/understanding-the-role-of-optometrists-in-primary-eye-care-in-2023', destination: '/articles', permanent: true },
      { source: '/vision-therapy-for-children-with-learning-disabilities-in-nigeria-2023', destination: '/articles', permanent: true },
      { source: '/category/:slug', destination: '/articles', permanent: true },
    ]
  },
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  transpilePackages: ['@keystatic/core', '@keystatic/next'],
}

export default nextConfig

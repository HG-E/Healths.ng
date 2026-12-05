import type { NextConfig } from 'next'

// The editor at /keystatic talks to GitHub, so the content policy skips it.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://vitals.vercel-insights.com",
  'frame-src https://www.youtube.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      ...(process.env.NODE_ENV === 'production'
        ? [{ source: '/((?!keystatic).*)', headers: [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }] }]
        : []),
    ]
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
  // Old WordPress URLs (pre-2024 site) so existing links and search results keep working.
  async redirects() {
    return [
      // Pricing now lives on the services page; the team is part of About.
      { source: '/pricing', destination: '/services#plans', permanent: true },
      { source: '/team', destination: '/about#team', permanent: true },
      { source: '/a-day-in-the-life-of-a-pediatric-nurse-living-in-nigeria', destination: '/articles/a-day-in-the-life-of-a-pediatric-nurse-living-in-nigeria', permanent: true },
      { source: '/balancing-work-and-family-life-as-a-nurse', destination: '/articles/balancing-work-and-family-life-as-a-nurse', permanent: true },
      { source: '/common-eye-conditions-in-nigeria-and-how-to-treat-them-in-2023', destination: '/articles/common-eye-conditions-in-nigeria-and-how-to-treat-them-in-2023', permanent: true },
      { source: '/developing-leadership-skills-as-a-nurse-in-2023', destination: '/articles/developing-leadership-skills-as-a-nurse-in-2023', permanent: true },
      { source: '/getting-to-zero-can-radiography-help-eliminate-malaria-in-high-risk-areas', destination: '/articles', permanent: true },
      { source: '/happy-national-nurses-week-celebrating-the-heart-of-healthcare', destination: '/articles/international-nurses-day-honouring-nigerias-nurses', permanent: true },
      { source: '/articles/happy-national-nurses-week-celebrating-the-heart-of-healthcare', destination: '/articles/international-nurses-day-honouring-nigerias-nurses', permanent: true },
      { source: '/how-empathy-improves-your-mental-health-the-science-and-practice-of-compassion', destination: '/articles/how-empathy-improves-your-mental-health-the-science-and-practice-of-compassion', permanent: true },
      { source: '/how-nutrition-affects-your-mental-health-the-best-and-worst-foods-for-your-mood', destination: '/articles/how-nutrition-affects-your-mental-health-the-best-and-worst-foods-for-your-mood', permanent: true },
      { source: '/how-technology-is-changing-the-nursing-profession', destination: '/articles/how-technology-is-changing-the-nursing-profession', permanent: true },
      { source: '/how-to-choose-the-right-pharmacy-school-in-nigeria-2023', destination: '/articles/how-to-choose-the-right-pharmacy-school-in-nigeria-2023', permanent: true },
      { source: '/how-to-make-better-decisions-with-mindfulness-a-step-by-step-guide', destination: '/articles/how-to-make-better-decisions-with-mindfulness-a-step-by-step-guide', permanent: true },
      { source: '/how-to-set-healthy-boundaries-for-your-mental-health-tips-and-examples', destination: '/articles/how-to-set-healthy-boundaries-for-your-mental-health-tips-and-examples', permanent: true },
      { source: '/how-to-start-a-successful-pharmacy-business-in-nigeria-2023', destination: '/articles/how-to-start-a-successful-pharmacy-business-in-nigeria-2023', permanent: true },
      { source: '/nursing-with-heart-the-importance-of-compassion-in-patient-care', destination: '/articles/nursing-with-heart-the-importance-of-compassion-in-patient-care', permanent: true },
      { source: '/radiation-safety-and-regulation-in-nigeria', destination: '/articles/radiation-safety-and-regulation-in-nigeria', permanent: true },
      { source: '/radiography-and-telemedicine-in-nigeria-2023', destination: '/articles/radiography-and-telemedicine-in-nigeria-2023', permanent: true },
      { source: '/radiography-education-and-training-in-nigeria-2023', destination: '/articles/radiography-education-and-training-in-nigeria-2023', permanent: true },
      { source: '/strategies-for-effective-time-management-in-nursing-for-nigerians', destination: '/articles/strategies-for-effective-time-management-in-nursing-for-nigerians', permanent: true },
      { source: '/the-convergence-of-radiography-and-malaria-prevention-what-you-need-to-know', destination: '/articles', permanent: true },
      { source: '/the-evolution-of-nursing-from-florence-nightingale-to-modern-day-nurses', destination: '/articles/the-evolution-of-nursing-from-florence-nightingale-to-modern-day-nurses', permanent: true },
      { source: '/the-future-of-pharmacy-in-nigeria-innovations-and-trends', destination: '/articles/the-future-of-pharmacy-in-nigeria-innovations-and-trends', permanent: true },
      { source: '/the-impact-of-counterfeit-drugs-in-nigeria-healthcare-system-2023', destination: '/articles/the-impact-of-counterfeit-drugs-in-nigeria-healthcare-system-2023', permanent: true },
      { source: '/the-importance-of-regular-eye-exams-for-children-and-adults-in-nigeria-2023', destination: '/articles/the-importance-of-regular-eye-exams-for-children-and-adults-in-nigeria-2023', permanent: true },
      { source: '/the-most-common-nigeria-disease-and-their-medications-you-need-to-know-in-2023', destination: '/articles/the-most-common-nigeria-disease-and-their-medications-you-need-to-know-in-2023', permanent: true },
      { source: '/the-relationship-between-nutrition-and-eye-health-in-nigeria-2023', destination: '/articles/the-relationship-between-nutrition-and-eye-health-in-nigeria-2023', permanent: true },
      { source: '/the-role-of-radiography-in-cancer-diagnosis-and-treatment-2023', destination: '/articles/the-role-of-radiography-in-cancer-diagnosis-and-treatment-2023', permanent: true },
      { source: '/the-role-of-radiography-in-trauma-and-emergency-care', destination: '/articles/the-role-of-radiography-in-trauma-and-emergency-care', permanent: true },
      { source: '/the-state-of-pharmacy-in-nigeria-challenges-and-opportunities-in-2023', destination: '/articles/the-state-of-pharmacy-in-nigeria-challenges-and-opportunities-in-2023', permanent: true },
      { source: '/the-state-of-radiography-practice-in-nigeria', destination: '/articles/the-state-of-radiography-practice-in-nigeria', permanent: true },
      { source: '/the-urgent-role-of-pharmacists-in-nigeria-healthcare-system-2023', destination: '/articles/the-urgent-role-of-pharmacists-in-nigeria-healthcare-system-2023', permanent: true },
      { source: '/tips-for-maintaining-good-eye-health-in-nigeria-2023', destination: '/articles/tips-for-maintaining-good-eye-health-in-nigeria-2023', permanent: true },
      { source: '/understanding-and-managing-compassion-fatigue', destination: '/articles/understanding-and-managing-compassion-fatigue', permanent: true },
      { source: '/understanding-the-role-of-optometrists-in-primary-eye-care-in-2023', destination: '/articles/understanding-the-role-of-optometrists-in-primary-eye-care-in-2023', permanent: true },
      { source: '/vision-therapy-for-children-with-learning-disabilities-in-nigeria-2023', destination: '/articles/vision-therapy-for-children-with-learning-disabilities-in-nigeria-2023', permanent: true },
      { source: '/10-ways-to-stay-current-with-the-latest-nursing-research', destination: '/articles/10-ways-to-stay-current-with-the-latest-nursing-research', permanent: true },
      { source: '/7-hidden-causes-of-malaria-in-nigeria-2025', destination: '/articles/7-hidden-causes-of-malaria-in-nigeria-2025', permanent: true },
      { source: '/baby-mosquito-repellents-in-nigeria', destination: '/articles/baby-mosquito-repellents-in-nigeria', permanent: true },
      { source: '/best-practices-for-patient-education-and-communication-as-a-nurse', destination: '/articles/best-practices-for-patient-education-and-communication-as-a-nurse', permanent: true },
      { source: '/depression-in-nigeria-household', destination: '/articles/depression-in-nigeria-household', permanent: true },
      { source: '/dirty-gutters-and-malaria-in-nigeria', destination: '/articles/dirty-gutters-and-malaria-in-nigeria', permanent: true },
      { source: '/how-to-manage-stress-and-burnout-as-a-nurse-in-nigeria', destination: '/articles/how-to-manage-stress-and-burnout-as-a-nurse-in-nigeria', permanent: true },
      { source: '/mosquito-net-use-in-nigeria', destination: '/articles/mosquito-net-use-in-nigeria', permanent: true },
      { source: '/mosquito-nets-for-baby-cribs-in-nigeria', destination: '/articles/mosquito-nets-for-baby-cribs-in-nigeria', permanent: true },
      { source: '/mosquito-repellents-for-families-in-nigeria', destination: '/articles/mosquito-repellents-for-families-in-nigeria', permanent: true },
      { source: '/natural-mosquito-repellents-in-nigeria', destination: '/articles/natural-mosquito-repellents-in-nigeria', permanent: true },
      { source: '/signs-of-malaria-in-nigeria', destination: '/articles/signs-of-malaria-in-nigeria', permanent: true },
      { source: '/the-effects-of-climate-change-on-public-health-in-nigeria-2023', destination: '/articles/the-effects-of-climate-change-on-public-health-in-nigeria-2023', permanent: true },
      { source: '/the-impact-of-radiography-on-the-future-of-healthcare', destination: '/articles/the-impact-of-radiography-on-the-future-of-healthcare', permanent: true },
      { source: '/the-impact-of-social-media-on-public-health-in-nigeria', destination: '/articles/the-impact-of-social-media-on-public-health-in-nigeria', permanent: true },
      { source: '/the-impact-of-traditional-beliefs-on-public-health-in-nigeria-2023', destination: '/articles/the-impact-of-traditional-beliefs-on-public-health-in-nigeria-2023', permanent: true },
      { source: '/the-importance-of-water-sanitation-and-hygiene-wash-in-nigeria', destination: '/articles/the-importance-of-water-sanitation-and-hygiene-wash-in-nigeria', permanent: true },
      { source: '/the-importance-of-water-sanitation-and-hygiene-wash-in-nigeria-2023', destination: '/articles/the-state-of-maternal-and-child-health-in-nigeria', permanent: true },
      { source: '/articles/the-importance-of-water-sanitation-and-hygiene-wash-in-nigeria-2023', destination: '/articles/the-state-of-maternal-and-child-health-in-nigeria', permanent: true },
      { source: '/the-need-for-mental-health-services-in-nigeria', destination: '/articles/the-need-for-mental-health-services-in-nigeria', permanent: true },
      { source: '/the-role-of-community-health-workers-in-nigeria-2023', destination: '/articles/the-role-of-community-health-workers-in-nigeria-2023', permanent: true },
      { source: '/tips-for-improving-patient-outcomes-in-the-icu', destination: '/articles/tips-for-improving-patient-outcomes-in-the-icu', permanent: true },
      { source: '/category/:slug', destination: '/articles', permanent: true },
    ]
  },
  reactStrictMode: true,
  compiler: {
    // Errors and warnings stay, so a failing form or email shows in the server logs.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  transpilePackages: ['@keystatic/core', '@keystatic/next'],
}

export default nextConfig

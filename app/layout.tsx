import { SITE } from '@/lib/site'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, DM_Sans, Source_Serif_4 } from 'next/font/google'
import Script from 'next/script'
import { SafeAnalytics } from '@/components/site/SafeAnalytics'
import { PRIVATE_PATHS } from '@/lib/privateUrl'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
  display: 'swap',
  // Only article text uses it, so it should not be fetched ahead of time on every page.
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://healths.ng'),
  title: {
    default: 'Healths.ng Media Limited',
    template: '%s | Healths.ng',
  },
  description:
    'Plain-language health articles for Nigerians, visibility for health professionals, and digital services for healthcare organisations.',
  keywords: [
    'health media Nigeria',
    'healthcare digital transformation',
    'health articles Nigeria',
    'medical professionals digital skills',
    'health content Nigeria',
    'healthcare marketing Nigeria',
    'digital health Nigeria',
    'health training Nigeria',
  ],
  authors: [{ name: 'Healths.ng Media Limited' }],
  creator: 'Healths.ng Media Limited',
  publisher: 'Healths.ng Media Limited',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Healths.ng Media Limited',
    title: 'Healths.ng Media Limited',
    description:
      `${SITE.tagline} Health media and digital visibility from Nigeria.`,
    images: [
      {
        url: '/og/default-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Healths.ng Media Limited',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@healthsng',
    creator: '@healthsng',
    title: 'Healths.ng Media Limited',
    description:
      `${SITE.tagline} Health media and digital visibility from Nigeria.`,
    images: ['/og/default-og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/site.webmanifest',
  appleWebApp: { capable: true, title: 'Healths.ng', statusBarStyle: 'default' },
}

// `cover` lets the bottom tab bar respect the home indicator on notched phones.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${sourceSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased bg-white text-brand-charcoal font-body">
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        {children}
        <SafeAnalytics />
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                var hide = ${JSON.stringify(PRIVATE_PATHS)}.indexOf(location.pathname) > -1;
                gtag('config', '${gaMeasurementId}', hide ? { page_location: location.origin + location.pathname } : {});
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}

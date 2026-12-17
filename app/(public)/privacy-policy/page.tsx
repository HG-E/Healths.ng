import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/utils/seo'
import { databaseConfigured } from '@/lib/supabase/server'
import { brevoConfigured } from '@/lib/brevo'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How Healths.ng Media Limited collects, uses, and protects your personal data, and your rights under the Nigeria Data Protection Act 2023.',
  path: '/privacy-policy',
})

const lastUpdated = '17 December 2026'

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-brand-warm-gray border-b border-gray-200 py-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <Breadcrumbs className="-ml-1 mb-4" items={[{ label: 'Privacy Policy' }]} />
          <h1 className="font-display font-bold text-3xl text-brand-charcoal">Privacy Policy</h1>
          <p className="mt-2 text-brand-slate text-sm">Last updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Body */}
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl py-16">
        <div className="prose prose-gray max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-brand-charcoal prose-a:text-brand-teal prose-a:no-underline hover:prose-a:underline">

          <p className="lead text-gray-700 text-base leading-relaxed">
            Healths.ng Media Limited (&ldquo;Healths.ng&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to
            protecting your personal data. This Privacy Policy explains what information we collect,
            how we use it, who we share it with, and your rights under the{' '}
            <strong>Nigeria Data Protection Act 2023</strong>.
          </p>

          <p className="text-gray-600 text-sm">
            If you have questions about this policy, contact our Data Protection Officer at{' '}
            <a href="mailto:privacy@healths.ng">privacy@healths.ng</a>.
          </p>

          <hr className="my-8" />

          <h2>1. Who We Are</h2>
          <p>
            Healths.ng Media Limited is a Nigerian health media and digital empowerment company
            registered under the laws of the Federal Republic of Nigeria. Our principal office is
            in Owerri, Imo State, and we also have an office in Ojo, Lagos.
          </p>
          <ul>
            <li><strong>Company name:</strong> Healths.ng Media Limited</li>
            <li><strong>Email:</strong> hello@healths.ng</li>
            <li><strong>Phone:</strong> +234 703 051 5183</li>
            <li><strong>Offices:</strong> Owerri, Imo State (principal) and Ojo, Lagos, Nigeria</li>
          </ul>

          <h2>2. What Personal Data We Collect</h2>
          <p>We collect the following categories of personal data:</p>

          <h3>a. Information you provide directly</h3>
          <ul>
            <li><strong>Contact, free review and application forms:</strong> full name, email address, phone or WhatsApp number, organisation, city, profession, registration details, website links and your message, as each form asks</li>
            <li><strong>Healths.ng Source:</strong> your request (item, state, timing, budget and organisation), supplier applications (business details and a contact person), survey answers and buyer reviews. Survey contact details are kept only if you ask us to contact you or send updates.</li>
            <li><strong>Job posts:</strong> the job details, the employer, the way to apply, and your name and contact details. Only the job details and the way to apply are shown publicly, and only after a person has approved the listing. Your own name and contact details are not shown.</li>
            <li><strong>Event posts:</strong> the event details, the organiser, the way to join, and your name and contact details. Only the event details and the way to join are shown publicly, and only after a person has approved the event. Your own name and contact details are not shown.</li>
            <li><strong>Hiring requests:</strong> the role you are hiring for, state, timing, pay offered, organisation and your contact details. We ask you before sharing your contact details with a candidate.</li>
            <li><strong>Booking forms:</strong> name, email, phone, preferred date and time for discovery calls</li>
            <li><strong>Newsletter sign-up:</strong> email address and, optionally, your name</li>
            <li><strong>Training registration:</strong> name, email, profession, and payment information (processed by our payment partner)</li>
          </ul>

          <p>While you fill in a Source, hiring or job form, your answers are held in your browser tab so they survive a reload. They are cleared when you send the form or close the tab.</p>

          <h3>b. Information collected automatically</h3>
          <ul>
            <li><strong>Where you came from:</strong> the referring website or campaign tag and the first page you opened, attached to a form only when you send it</li>
            <li><strong>Usage data:</strong> pages visited, time on site, referral source, browser type, and device information (via Vercel Analytics)</li>
            <li><strong>Network address:</strong> your IP address, used for a short time to limit repeated or automated form submissions</li>
            <li><strong>Cookies:</strong> session identifiers and preference cookies. See Section 7 for details.</li>
          </ul>

          <h3>c. Information from third parties</h3>
          <p>
            We do not purchase or acquire personal data from third-party data brokers.
          </p>

          <h2>3. How We Use Your Data</h2>
          <p>We use your personal data only for the following purposes:</p>
          <ul>
            <li>To respond to your enquiries and contact form submissions</li>
            <li>To handle hiring requests and look for people who may suit the role, and to check job posts and show approved listings</li>
            <li>To handle Source requests, check supplier applications, publish reviews you agreed to, and report survey findings in summary without names. We ask before sharing a buyer&apos;s contact details with a supplier</li>
            <li>To confirm and manage your discovery call or training booking</li>
            <li>To send you our newsletter (only if you subscribed, you can unsubscribe at any time)</li>
            <li>To deliver services you have engaged us for</li>
            <li>To improve our website and services through aggregated, anonymised analytics</li>
            <li>To comply with applicable Nigerian law</li>
          </ul>
          <p>
            We do <strong>not</strong> use your data for automated decision-making or profiling that
            produces legal or similarly significant effects on you.
          </p>

          <h2>4. Legal Basis for Processing</h2>
          <p>Under the Nigeria Data Protection Act 2023, we process your data on the following lawful bases:</p>
          <ul>
            <li><strong>Consent:</strong> newsletter subscriptions, marketing communications</li>
            <li><strong>Contract performance:</strong> service delivery to clients who have engaged us</li>
            <li><strong>Legitimate interest:</strong> responding to contact enquiries, improving our services, website analytics</li>
            <li><strong>Legal obligation:</strong> retaining financial records and tax documentation as required by Nigerian law</li>
          </ul>

          <h2>5. Who We Share Your Data With</h2>
          <p>
            We do not sell your personal data. We share it only with the following trusted processors,
            under written agreements, who help us deliver our services:
          </p>
          <ul>
            <li><strong>Resend</strong>: email delivery (contact form notifications, newsletters, booking confirmations)</li>
            <li><strong>Vercel</strong>: website hosting and analytics (anonymised traffic data)</li>
            <li><strong>GitHub</strong>: content storage for our editorial system (article content only; no personal data stored)</li>
            <li><strong>Our mailbox provider</strong>: where the requests you send us arrive and are kept</li>
            {databaseConfigured() && <li><strong>Supabase</strong>: database that stores form submissions, bookings and newsletter subscriptions</li>}
            {process.env.UPSTASH_REDIS_REST_URL && <li><strong>Upstash</strong>: short-lived counters that protect our forms against abuse</li>}
            {brevoConfigured() && <li><strong>Brevo</strong>: newsletter mailing list</li>}
            {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <li><strong>Google Analytics</strong>: website usage measurement</li>}
          </ul>
          <p>
            All processors are bound by data processing agreements and are only permitted to use your
            data to perform services on our behalf.
          </p>

          <p>Some of these providers store or process data outside Nigeria.</p>

          <h2>6. Data Retention</h2>
          <ul>
            <li><strong>Contact/enquiry data:</strong> retained for 24 months from the date of last contact</li>
            <li><strong>Source and hiring requests, job and event posts, applications and survey answers:</strong> retained for 24 months from the last contact. An approved job or event listing stops showing on the site after its closing date or event date, and may remain in our public code archive. Published listings and reviews stay until removed</li>
            <li><strong>Newsletter subscribers:</strong> retained until you unsubscribe</li>
            <li><strong>Client service records:</strong> retained for 7 years (as required by Nigerian tax law)</li>
            <li><strong>Analytics data:</strong> anonymised; no personal retention period applies</li>
          </ul>

          <h2>7. Cookies</h2>
          <p>We use the following types of cookies:</p>
          <ul>
            <li><strong>Strictly necessary:</strong> required for the website to function (session cookies). Cannot be disabled.</li>
            <li><strong>Analytics:</strong> Vercel Analytics collects aggregated data without cookies. {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && 'Google Analytics sets cookies to measure how the site is used. You can block these in your browser settings.'}</li>
          </ul>
          <p>
            We do not use advertising or retargeting cookies.
          </p>

          <h2>8. Your Rights Under the Nigeria Data Protection Act</h2>
          <p>You have the right to:</p>
          <ul>
            <li><strong>Access</strong> the personal data we hold about you</li>
            <li><strong>Rectify</strong> inaccurate or incomplete data</li>
            <li><strong>Erasure</strong> (&ldquo;right to be forgotten&rdquo;), request deletion of your data where we have no lawful reason to retain it</li>
            <li><strong>Restriction</strong> of processing in certain circumstances</li>
            <li><strong>Data portability</strong>: receive your data in a structured, machine-readable format</li>
            <li><strong>Object</strong> to processing based on legitimate interest</li>
            <li><strong>Withdraw consent</strong> at any time for consent-based processing (e.g., newsletter unsubscribe)</li>
          </ul>
          <p>
            To exercise any of these rights, email <a href="mailto:privacy@healths.ng">privacy@healths.ng</a>.
            We will respond within 30 days. If you believe we have mishandled your data, you may
            lodge a complaint with the{' '}
            <strong>Nigeria Data Protection Commission (NDPC)</strong> at{' '}
            <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">ndpc.gov.ng</a>.
          </p>

          <h2>9. Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your data,
            including TLS encryption in transit, access controls, and regular security reviews.
            No method of transmission over the internet is 100% secure; however, we take all
            reasonable steps to protect your data.
          </p>

          <h2>10. Children&rsquo;s Privacy</h2>
          <p>
            Our services are directed at adults and healthcare professionals. We do not knowingly
            collect personal data from individuals under the age of 18. If you believe we have
            inadvertently collected such data, please contact us immediately and we will delete it.
          </p>

          <h2>11. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. When we do, we will update the &ldquo;Last
            updated&rdquo; date at the top of this page. Significant changes will be communicated
            to newsletter subscribers by email.
          </p>

          <h2>12. Contact Us</h2>
          <p>
            For any privacy-related questions or to exercise your data rights:
          </p>
          <ul>
            <li>Email: <a href="mailto:privacy@healths.ng">privacy@healths.ng</a></li>
            <li>General: <a href="mailto:hello@healths.ng">hello@healths.ng</a></li>
            <li>Address: Healths.ng Media Limited, Owerri, Imo State, Nigeria (also Ojo, Lagos)</li>
          </ul>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
          <Link href="/terms" className="text-brand-teal font-semibold text-sm hover:underline py-2">
            Read our Terms of Service →
          </Link>
          <Link href="/contact" className="text-brand-teal font-semibold text-sm hover:underline py-2">
            Contact us with questions →
          </Link>
        </div>
      </div>
    </div>
  )
}

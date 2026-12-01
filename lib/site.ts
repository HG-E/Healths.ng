// Single source of truth for company contact details and shared links.
export const SITE = {
  name: 'Healths.ng Media Limited',
  tagline: 'Health Media · Digital Visibility · Healthcare Transformation',
  url: 'https://healths.ng',
  cac: '8736166',
  email: 'hello@healths.ng',
  emailSecondary: 'healthsdotng@gmail.com',
  phoneDisplay: '+234 703 051 5183',
  whatsappNumber: '2347030515183',
} as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const ASM = {
  name: 'ASM Nigeria Conference 2026',
  url: 'https://www.asmnigeriaconference.com.ng/',
  dates: '22–25 November 2026',
  place: 'Abuja, Nigeria (hybrid: in person and online)',
  partnerPage: 'https://www.asmnigeriaconference.com.ng/partners',
} as const

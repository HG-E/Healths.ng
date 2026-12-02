import { SITE, whatsappLink } from '@/lib/site'

// Small helpers that turn a form submission into a fast follow-up.

/** International digits for wa.me, assuming Nigeria for local 0-numbers. */
export function toWhatsappNumber(phone: string): string | null {
  let digits = phone.replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  else if (digits.startsWith('0') && digits.length === 11) digits = `234${digits.slice(1)}`
  return digits.length >= 10 && digits.length <= 15 ? digits : null
}

export function replyOnWhatsappUrl(phone: string, name: string, subject: string) {
  const number = toWhatsappNumber(phone)
  if (!number) return null
  const text = `Hello ${name}, this is Healths.ng. Thank you for your request (${subject}).`
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

/**
 * A greeting that is safe to put in an email sent to an address a stranger
 * typed: the first word of the name only, and nothing that looks like a link.
 */
export function safeFirstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? ''
  return /^[\p{L}'’-]{1,30}\.?$/u.test(first) ? first : 'there'
}

export const NEXT_STEPS = {
  review: {
    intro: 'We have your request for a free Digital Presence Review.',
    steps: ['We confirm on WhatsApp within 24 business hours.', 'We send your one-page plan in 2 business days.', 'A 15-minute call to walk through it, if you want one.'],
  },
  featured: {
    intro: 'We have your application.',
    steps: ['We reply within 24 business hours.', 'We check your registration with your professional body.', 'You approve anything we draft before it is published.'],
  },
  contact: {
    intro: 'We have your message.',
    steps: ['We reply within 24 business hours.'],
  },
} as const

export const followUpLink = () => whatsappLink(`Hello ${SITE.name}, I have just sent a request on your website.`)

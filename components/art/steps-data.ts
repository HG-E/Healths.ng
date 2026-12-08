import { BarChart3, CalendarCheck, ClipboardCheck, FileText, MessageCircle, Mic, PenLine, Phone, Rocket, Send, ShieldCheck } from 'lucide-react'
import type { Step } from './Steps'

// Process explainers shared by more than one page. Keep the promises in one place.

export const reviewSteps: Step[] = [
  { icon: Send, title: 'You send the form', body: 'We confirm on WhatsApp within 24 business hours.' },
  { icon: FileText, title: 'We review', body: 'We send your one-page plan in 2 business days.' },
  { icon: Phone, title: 'A 15-minute call', body: 'We walk through the plan. You decide what happens next.' },
]

export const spotlightSteps: Step[] = [
  { icon: PenLine, title: 'Apply', body: 'Short form with your registration details.' },
  { icon: ShieldCheck, title: 'We verify', body: 'We check your licence with your professional body.' },
  { icon: Mic, title: 'Interview', body: 'A 20-minute conversation, then you approve the draft.' },
  { icon: Rocket, title: 'Publish', body: 'Live on Healths.ng and in the newsletter.' },
]

export const workingSteps: Step[] = [
  { icon: ClipboardCheck, when: 'FREE · DAY 0', title: 'Presence review', body: 'One-page plan in 2 business days. Yours to keep, with or without us.' },
  { icon: CalendarCheck, when: 'WEEK 1', title: 'Plan and sign-off', body: 'We agree goals, a written scope and your starting numbers.' },
  { icon: Rocket, when: 'MONTH 1', title: 'First work goes live', body: 'Website or listings go live. You see the first progress report.' },
  { icon: BarChart3, when: 'EVERY MONTH', title: 'Report and review', body: 'Enquiries, searches and content results against your starting numbers, then a call on what to do next.' },
]

export const enquirySteps: Step[] = [
  { icon: MessageCircle, title: 'Tell us what you need', body: 'Message us on WhatsApp or book a free discovery call.' },
  { icon: FileText, title: 'Get a clear proposal', body: 'It sets out the work for your project.' },
  { icon: ClipboardCheck, title: 'You decide', body: 'Go ahead when the plan makes sense to you.' },
]

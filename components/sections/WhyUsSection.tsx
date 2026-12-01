import { HeartPulse, Handshake, Wrench } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'

const reasons = [
  {
    icon: HeartPulse,
    title: 'We Understand Healthcare',
    description:
      'We work at the intersection of healthcare, science communication and digital technology, so we speak your language and understand your audience.',
    color: 'text-brand-teal',
    bg: 'bg-brand-teal-50',
  },
  {
    icon: Wrench,
    title: 'Real Work, Delivered',
    description:
      'We build and run real digital platforms, from design and development to hosting, deployment and technical support.',
    color: 'text-brand-green',
    bg: 'bg-emerald-50',
  },
  {
    icon: Handshake,
    title: 'Clear, Honest Scoping',
    description:
      'We start by understanding your problem, then recommend only what you need, with a written scope, timeline and cost before work begins.',
    color: 'text-brand-gold-dark',
    bg: 'bg-amber-50',
  },
]

export function WhyUsSection() {
  return (
    <section className="py-20 bg-white" aria-labelledby="why-us-heading">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <SectionHeading
          id="why-us-heading"
          label="Why Healths.ng"
          title="A Digital Partner That Understands Your Field"
          subtitle="Healthcare and science have their own audiences, standards and constraints. Our approach is built around them."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {reasons.map(({ icon: Icon, title, description, color, bg }) => (
            <div key={title} className="text-center group">
              <div className={`w-16 h-16 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                <Icon size={28} className={color} />
              </div>
              <h3 className="font-display font-bold text-xl text-brand-charcoal mb-3">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

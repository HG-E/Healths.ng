import { Stethoscope, FlaskConical, GraduationCap, Landmark, Rocket } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'

const audiences = [
  {
    icon: Stethoscope,
    who: 'Hospitals, clinics & healthcare facilities',
    problem: 'Excellent care, but a weak or outdated online presence.',
  },
  {
    icon: FlaskConical,
    who: 'Laboratories & diagnostic centres',
    problem: 'Prospective clients cannot easily find your services or contact you.',
  },
  {
    icon: GraduationCap,
    who: 'Researchers, lecturers & professionals',
    problem: 'Valuable expertise that is hard to discover online.',
  },
  {
    icon: Landmark,
    who: 'Associations, conferences & institutions',
    problem: 'Events and communication that need reliable digital infrastructure.',
  },
  {
    icon: Rocket,
    who: 'Healthcare entrepreneurs & health-tech founders',
    problem: 'A credible, professional identity that builds trust from day one.',
  },
]

export function AudienceSection() {
  return (
    <section className="py-20 bg-white" aria-labelledby="audience-heading">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <SectionHeading
          id="audience-heading"
          label="Who We Serve"
          title="Built for Healthcare, Science and Professional Communities"
          subtitle="The challenges are different, so the solutions are too."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {audiences.map(({ icon: Icon, who, problem }) => (
            <div key={who} className="p-6 rounded-2xl bg-brand-warm-gray border border-gray-100">
              <div className="w-11 h-11 bg-brand-teal-50 rounded-xl flex items-center justify-center mb-4">
                <Icon size={20} className="text-brand-teal" />
              </div>
              <h3 className="font-display font-bold text-brand-charcoal mb-2">{who}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import Badge from '../ui/Badge'
import TestimonialCard from './TestimonialCard'
import CommunityStats from './CommunityStats'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    age: 27,
    occupation: 'Software Engineer',
    review:
      'FemCare helped me identify patterns between poor sleep and severe cramps. My doctor appreciated the health report during consultations.',
  },
  {
    name: 'Ananya Patel',
    age: 31,
    occupation: 'Marketing Manager',
    review:
      'Medication reminders and hydration tracking improved my daily routine. The AI recommendations felt genuinely useful.',
  },
  {
    name: 'Riya Mehta',
    age: 24,
    occupation: 'Medical Student',
    review:
      'The health timeline made it easy to understand my cycle and symptom history. Everything was available in one place.',
  },
]

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-primary-50/40 to-white py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-primary-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-accent-pink-200/20 blur-3xl" />

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge tone="pink" className="mb-5">
            <Sparkles className="mr-1.5 h-3 w-3" /> SUCCESS STORIES
          </Badge>
          <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl">
            Helping women take control
            <br />
            of their{' '}
            <span className="bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
              health journey.
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Thousands of women use FemCare to better understand their cycle,
            improve wellness habits and prepare for medical consultations with
            confidence.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} {...t} index={i} />
          ))}
        </div>

        <CommunityStats />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-accent-pink-500 p-10 text-center shadow-[0_20px_50px_-12px_rgba(124,58,237,0.35)] sm:p-14"
        >
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Join thousands of women building healthier habits.
          </h3>
          <button className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-base font-semibold text-primary shadow-lg transition-transform hover:scale-[1.03]">
            Start Your Journey <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import {
  Brain,
  CalendarDays,
  Activity,
  ShieldCheck,
  FileText,
  Sparkles,
} from 'lucide-react'
import FeatureCard from './FeatureCard'

const features = [
  {
    icon: Brain,
    title: 'AI Health Companion',
    description:
      'Get personalized health guidance based on symptoms, cycle history and lifestyle.',
  },
  {
    icon: CalendarDays,
    title: 'Cycle Prediction',
    description:
      'Predict upcoming cycles, ovulation and hormonal phases with AI-assisted accuracy.',
  },
  {
    icon: Activity,
    title: 'Health Analytics',
    description:
      'Visualize trends across sleep, hydration, mood, medication and symptoms.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Secure',
    description:
      'All medical records are encrypted with privacy-first architecture.',
  },
  {
    icon: FileText,
    title: 'Doctor Reports',
    description:
      'Generate professional PDF summaries before doctor appointments.',
  },
  {
    icon: Sparkles,
    title: 'Smart Recommendations',
    description:
      'Receive AI-powered insights and healthy habit suggestions every day.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

export default function Features() {
  return (
    <section id="features" className="bg-gradient-to-b from-white via-primary-50/30 to-white py-20 sm:py-28 dark:bg-gradient-to-b dark:from-background-dark dark:via-primary-900/10 dark:to-background-dark">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl dark:text-text-dark">
            Everything you need for smarter women's healthcare
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted dark:text-muted-dark">
            FemCare combines AI, health tracking, secure medical records, and
            predictive analytics into one intelligent platform.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8"
        >
          {features.map((f, i) => (
            <FeatureCard key={f.title} index={i} {...f} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

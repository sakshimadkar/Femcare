import { motion } from 'framer-motion'
import {
  CalendarDays,
  Activity,
  Droplets,
  Sparkles,
  Heart,
  Pill,
  Moon,
  TrendingUp,
  ArrowRight,
} from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import TimelineCard from './TimelineCard'

const bullets = [
  {
    icon: CalendarDays,
    title: 'Cycle Tracking',
    description: 'Monitor phases, flow, and ovulation windows with precision.',
  },
  {
    icon: Activity,
    title: 'Symptom Analysis',
    description: 'Spot patterns between symptoms and your hormonal shifts.',
  },
  {
    icon: Droplets,
    title: 'Daily Wellness',
    description: 'Track hydration, sleep, mood, and nutrition in one place.',
  },
  {
    icon: Sparkles,
    title: 'AI Insights',
    description: 'Let Asha surface trends and recommendations automatically.',
  },
]

const events = [
  {
    date: 'July 2',
    tag: 'Cycle',
    title: 'Cycle Started',
    description: 'Day 1 of your menstrual phase. Cramps and fatigue logged.',
    icon: Heart,
    tone: 'purple',
  },
  {
    date: 'July 4',
    tag: 'Hydration',
    title: 'Hydration Goal Completed',
    description: 'You hit 2.5L of water intake for the third day in a row.',
    icon: Droplets,
    tone: 'blue',
  },
  {
    date: 'July 6',
    tag: 'Medication',
    title: 'Medication Taken',
    description: 'Evening dose of iron supplement logged on schedule.',
    icon: Pill,
    tone: 'pink',
  },
  {
    date: 'July 8',
    tag: 'Sleep',
    title: 'Sleep Improved',
    description: 'Average sleep rose to 7h 20m, up from 6h 40m last week.',
    icon: Moon,
    tone: 'indigo',
  },
  {
    date: 'July 10',
    tag: 'AI Insight',
    title: 'AI Insight Generated',
    description: 'Asha detected a positive trend between hydration and mood.',
    icon: Sparkles,
    tone: 'gradient',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function HealthTimeline() {
  return (
    <section
      id="timeline"
      className="bg-gradient-to-b from-white via-primary-50/30 to-white py-20 sm:py-28 dark:bg-gradient-to-b dark:from-background-dark dark:via-primary-900/10 dark:to-background-dark"
    >
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <TimelineCard events={events} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-1 lg:order-2"
          >
            <Badge tone="pink" className="mb-5">
              <CalendarDays className="mr-1.5 h-3 w-3" /> YOUR HEALTH STORY
            </Badge>
            <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl dark:text-text-dark">
              One timeline.{' '}
              <span className="bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
                Every important health event.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted dark:text-muted-dark">
              FemCare intelligently connects your cycle, symptoms, medication,
              hydration, sleep, mood, nutrition and AI insights into one
              easy-to-understand health journey.
            </p>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-10 grid gap-5 sm:grid-cols-2"
            >
              {bullets.map((b) => (
                <motion.div
                  key={b.title}
                  variants={itemAnim}
                  className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white/60 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-primary-200 hover:bg-primary-50/40 dark:border-border-dark dark:bg-surface-dark/60 dark:hover:border-primary-700 dark:hover:bg-primary-900/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-accent-pink-100 text-primary dark:from-primary-900/50 dark:to-accent-pink-500/20 dark:text-primary-300">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-text dark:text-text-dark">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted dark:text-muted-dark">
                      {b.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative mt-16 overflow-hidden rounded-[32px] bg-gradient-to-br from-primary via-primary-600 to-accent-pink-500 p-8 shadow-[0_30px_60px_-15px_rgba(124,58,237,0.35)] sm:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent-pink-300/20 blur-3xl" />

          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-white/90">
                <TrendingUp className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-wider">
                  Health Summary
                </p>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-white/95 sm:text-xl">
                This month's trends indicate improved hydration, more consistent
                sleep and reduced fatigue. Continue maintaining healthy habits
                to support hormonal balance.
              </p>
            </div>
            <Button
              as="button"
              size="lg"
              className="shrink-0 bg-white text-primary hover:bg-white/90 focus-visible:ring-white"
            >
              View Full Report <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

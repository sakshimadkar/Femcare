import { motion } from 'framer-motion'
import {
  BarChart3,
  TrendingUp,
  HeartPulse,
  Droplets,
  MoonStar,
  Activity,
  Moon,
  Pill,
  CalendarDays,
  ArrowRight,
} from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import StatCard from './StatCard'
import WellnessChart from './WellnessChart'
import ProgressCard from './ProgressCard'

const bullets = [
  { icon: BarChart3, title: 'Trend Analysis', description: 'Visualize patterns across your cycle, mood, and symptoms.' },
  { icon: HeartPulse, title: 'Wellness Score', description: 'A daily composite score that reflects your overall health.' },
  { icon: Droplets, title: 'Hydration Progress', description: 'Track water intake against your personalized daily goal.' },
  { icon: MoonStar, title: 'Sleep Insights', description: 'Understand how rest quality connects to your hormonal phases.' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function DashboardPreview() {
  return (
    <section
      id="analytics"
      className="bg-gradient-to-b from-white via-primary-50/30 to-white py-20 sm:py-28 dark:bg-gradient-to-b dark:from-background-dark dark:via-primary-900/10 dark:to-background-dark"
    >
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-1"
          >
            <Badge tone="pink" className="mb-5">
              <BarChart3 className="mr-1.5 h-3 w-3" /> SMART HEALTH ANALYTICS
            </Badge>
            <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl dark:text-text-dark">
              Understand your health
              <br />
              through{' '}
              <span className="bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
                beautiful insights.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted dark:text-muted-dark">
              FemCare transforms your daily health records into meaningful
              analytics that help you recognize patterns, improve habits, and
              make informed health decisions.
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
                  whileHover={{
                    y: -4,
                    boxShadow: [
                      '0 8px 24px -4px rgba(124,58,237,0.2)',
                      '0 16px 48px -4px rgba(124,58,237,0.35)',
                      '0 8px 24px -4px rgba(124,58,237,0.2)',
                    ],
                    transition: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="flex cursor-pointer items-start gap-4 rounded-2xl border border-gray-100 bg-white/60 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-primary-200 hover:bg-primary-50/40 dark:border-border-dark dark:bg-surface-dark/60 dark:hover:border-primary-700 dark:hover:bg-primary-900/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-accent-pink-100 text-primary dark:from-primary-900/50 dark:to-accent-pink-500/20 dark:text-primary-300">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-text dark:text-text-dark">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted dark:text-muted-dark">{b.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.6, ease: 'easeOut' },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="order-2"
          >
            <div className="relative rounded-[32px] border border-primary-100 bg-surface/80 p-6 shadow-[0_30px_60px_-15px_rgba(124,58,237,0.18)] backdrop-blur-xl dark:border-border-dark dark:bg-surface-dark/80 sm:p-8">
              <div className="flex items-center justify-between pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-muted-dark">
                    Dashboard Preview
                  </p>
                  <p className="mt-1 text-lg font-bold text-text dark:text-text-dark">
                    Your Health at a Glance
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary-900/40 dark:text-primary-300">
                  <Activity className="h-3 w-3" /> Live
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatCard icon={HeartPulse} label="Wellness Score" value="92%" accent="green" index={0} />
                <StatCard icon={CalendarDays} label="Current Cycle" value="Day 16" accent="purple" index={1} />
                <StatCard icon={Moon} label="Sleep" value="7h 48m" accent="blue" index={2} />
                <StatCard icon={Droplets} label="Hydration" value="6 / 8" accent="cyan" index={3} />
              </div>

              <div className="mt-4">
                <WellnessChart />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <ProgressCard icon={Pill} label="Medication" percentage={80} accent="purple" index={0} />
                <ProgressCard icon={CalendarDays} label="Cycle Tracking" percentage={96} accent="pink" index={1} />
                <ProgressCard icon={Droplets} label="Water Goal" percentage={75} accent="cyan" index={2} />
              </div>
            </div>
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
                <p className="text-sm font-semibold uppercase tracking-wider">Your health is improving.</p>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-white/95 sm:text-xl">
                Your consistency over the last month shows measurable
                improvements in sleep, hydration and symptom management.
              </p>
            </div>
            <Button
              as="button"
              size="lg"
              className="shrink-0 bg-white text-primary hover:bg-white/90 focus-visible:ring-white"
            >
              Explore Dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

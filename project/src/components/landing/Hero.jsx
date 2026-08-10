import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, HeartPulse, Calendar, TrendingUp } from 'lucide-react'
import Button from '../ui/Button'
import { ROUTES } from '../../constants/app'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const cycleDays = [
  { d: 1, phase: 'menstrual' },
  { d: 2, phase: 'menstrual' },
  { d: 3, phase: 'menstrual' },
  { d: 4, phase: 'menstrual' },
  { d: 5, phase: 'menstrual' },
  { d: 6, phase: 'follicular' },
  { d: 7, phase: 'follicular' },
  { d: 8, phase: 'follicular' },
  { d: 9, phase: 'follicular' },
  { d: 10, phase: 'follicular' },
  { d: 11, phase: 'follicular' },
  { d: 12, phase: 'follicular' },
  { d: 13, phase: 'ovulation' },
  { d: 14, phase: 'ovulation' },
  { d: 15, phase: 'ovulation' },
  { d: 16, phase: 'luteal' },
  { d: 17, phase: 'luteal' },
  { d: 18, phase: 'luteal' },
  { d: 19, phase: 'luteal' },
  { d: 20, phase: 'luteal' },
  { d: 21, phase: 'luteal' },
  { d: 22, phase: 'luteal' },
  { d: 23, phase: 'luteal' },
  { d: 24, phase: 'luteal' },
  { d: 25, phase: 'luteal' },
  { d: 26, phase: 'luteal' },
  { d: 27, phase: 'luteal' },
  { d: 28, phase: 'luteal' },
]

const phaseStyles = {
  menstrual: 'bg-accent-pink-500',
  follicular: 'bg-primary-300',
  ovulation: 'bg-accent-mint-500',
  luteal: 'bg-primary-500',
}

const phaseLabels = [
  { name: 'Period', color: 'bg-accent-pink-500' },
  { name: 'Follicular', color: 'bg-primary-300' },
  { name: 'Ovulation', color: 'bg-accent-mint-500' },
  { name: 'Luteal', color: 'bg-primary-500' },
]

const stats = [
  { icon: Calendar, label: 'Day 14', sub: 'Ovulation' },
  { icon: HeartPulse, label: '98%', sub: 'Regular cycle' },
  { icon: TrendingUp, label: '28 days', sub: 'Avg length' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl dark:bg-primary-800/20" />
        <div className="absolute top-20 right-0 h-80 w-80 rounded-full bg-accent-pink-400/30 blur-3xl dark:bg-accent-pink-600/15" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-accent-mint-400/20 blur-3xl dark:bg-accent-mint-600/10" />
      </div>

      <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div className="text-center lg:text-left">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mx-auto max-w-xl text-4xl font-bold leading-tight text-text sm:text-5xl md:text-6xl lg:mx-0 dark:text-text-dark"
          >
            Understand your body.{' '}
            <span className="bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
              One cycle at a time.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mx-auto mt-5 max-w-lg text-lg text-muted lg:mx-0 dark:text-muted-dark"
          >
            Track your cycle, log symptoms, and get personalized AI insights —
            so you always know what your body needs, when it needs it.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button as={Link} to={ROUTES.signup} size="lg">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
            <Button as={Link} to={ROUTES.login} variant="outline" size="lg">
              Log in
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center justify-center gap-6 lg:justify-start"
          >
            <div className="flex -space-x-2">
              {['FF8DAA', '8B5CF6', '34D399', 'C4B5FD'].map((c) => (
                <span
                  key={c}
                  className="h-8 w-8 rounded-full border-2 border-surface dark:border-surface-dark"
                  style={{ backgroundColor: `#${c}` }}
                />
              ))}
            </div>
            <p className="text-sm text-muted dark:text-muted-dark">
              <span className="font-semibold text-text dark:text-text-dark">12,000+</span> women
              tracking today
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative rounded-2xl bg-surface p-6 shadow-glow dark:bg-surface-dark">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted dark:text-muted-dark">Your cycle</p>
                <p className="text-lg font-semibold text-text dark:text-text-dark">October 2025</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-mint-400/20 px-3 py-1 text-xs font-semibold text-accent-mint-600">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-mint-500" />
                Ovulating
              </span>
            </div>

            <div className="mt-5 grid grid-cols-7 gap-1.5">
              {cycleDays.map((day) => (
                <motion.div
                  key={day.d}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + day.d * 0.015, duration: 0.2 }}
                  className={`flex h-8 items-center justify-center rounded-md text-[10px] font-medium ${
                    phaseStyles[day.phase]
                  } ${
                    day.phase === 'menstrual' || day.phase === 'ovulation'
                      ? 'text-white'
                      : 'text-primary-900/70'
                  }`}
                >
                  {day.d}
                </motion.div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              {phaseLabels.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${p.color}`} />
                  <span className="text-xs text-muted dark:text-muted-dark">{p.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-primary-50 pt-5 dark:border-border-dark">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={5 + i}
                  className="text-center"
                >
                  <s.icon className="mx-auto h-4 w-4 text-primary" />
                  <p className="mt-1 text-sm font-bold text-text dark:text-text-dark">{s.label}</p>
                  <p className="text-[11px] text-muted dark:text-muted-dark">{s.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>

            <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-4 -top-4 hidden rounded-xl bg-surface p-3 shadow-card sm:block dark:bg-surface-dark"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/50">
                <Sparkles className="h-4 w-4 text-primary dark:text-primary-300" />
              </span>
              <div>
                <p className="text-xs font-semibold text-text dark:text-text-dark">AI Insight</p>
                <p className="text-[10px] text-muted dark:text-muted-dark">Energy peaking soon</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-4 hidden rounded-xl bg-surface p-3 shadow-card sm:block dark:bg-surface-dark"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-pink-400/20">
                <HeartPulse className="h-4 w-4 text-accent-pink-600 dark:text-accent-pink-400" />
              </span>
              <div>
                <p className="text-xs font-semibold text-text dark:text-text-dark">Symptom logged</p>
                <p className="text-[10px] text-muted dark:text-muted-dark">Feeling great today</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

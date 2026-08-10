import { motion } from 'framer-motion'
import { Brain, HeartPulse, ShieldCheck, Sparkles, Droplets, Moon, Activity, Smile } from 'lucide-react'
import Badge from '../ui/Badge'

const bullets = [
  {
    icon: Brain,
    title: 'Personalized Insights',
    description: 'Guidance tailored to your unique cycle and symptom history.',
  },
  {
    icon: HeartPulse,
    title: 'Daily Wellness Guidance',
    description: 'Actionable suggestions for sleep, hydration, and mood.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Secure',
    description: 'Your health data stays encrypted and fully under your control.',
  },
  {
    icon: Sparkles,
    title: 'Smart Pattern Detection',
    description: 'Asha spots trends across your data you might easily miss.',
  },
]

const stats = [
  { icon: Droplets, label: 'Hydration', value: '72%' },
  { icon: Moon, label: 'Sleep', value: '6h 42m' },
  { icon: Activity, label: 'Cycle Phase', value: 'Luteal' },
  { icon: Smile, label: 'Mood', value: 'Calm' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const float = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

export default function AISection() {
  return (
    <section id="ai" className="bg-gradient-to-b from-white via-primary-50/40 to-white py-20 sm:py-28 dark:bg-gradient-to-b dark:from-background-dark dark:via-primary-900/10 dark:to-background-dark">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Badge tone="pink" className="mb-5">
              <Sparkles className="mr-1.5 h-3 w-3" /> Meet Asha
            </Badge>
            <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl dark:text-text-dark">
              Your personal AI{' '}
              <span className="bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
                Women's Health Assistant
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              Asha understands your cycle, symptoms, medication, hydration,
              sleep, and wellness patterns to provide personalized health
              guidance throughout your journey.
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
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-accent-pink-100 text-primary">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-text">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{b.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <motion.div
              variants={float}
              animate="animate"
              className="relative rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-[0_30px_60px_-15px_rgba(124,58,237,0.18)] backdrop-blur-xl sm:p-8 dark:border-border-dark dark:bg-surface-dark/80"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-border-dark">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent-pink-500 text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-text">Asha</p>
                  <p className="text-xs text-muted">AI Health Assistant</p>
                </div>

              </div>

              <div className="space-y-4 pt-5">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex justify-end"
                >
                  <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm text-white shadow-sm">
                    Why am I feeling more tired this week?
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gray-50 px-4 py-3 text-sm leading-relaxed text-text dark:bg-surface dark:text-text-dark">
                    Based on your recent sleep history and hydration trends, your
                    fatigue may be related to inconsistent sleep and lower water
                    intake.
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="grid grid-cols-2 gap-3"
                >
                  {stats.map((s) => (
                    <motion.div
                      key={s.label}
                      whileHover={{
                        y: -6,
                        transition: { type: 'spring', stiffness: 300, damping: 20 },
                      }}
                      className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-gray-100 bg-white/80 p-3 transition-colors duration-200 hover:border-primary hover:bg-primary-50/40 dark:border-border-dark dark:bg-surface-dark/80 dark:hover:border-primary-600 dark:hover:bg-primary-900/30"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary transition-transform duration-200 group-hover:scale-110">
                        <s.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-muted">{s.label}</p>
                        <p className="text-sm font-semibold text-text">{s.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.1 }}
                  className="rounded-2xl bg-gradient-to-br from-primary to-accent-pink-500 p-5 text-white"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <p className="text-sm font-semibold">Today's Recommendation</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    Drink one extra glass of water today and try sleeping before
                    11 PM to improve tomorrow's energy levels.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

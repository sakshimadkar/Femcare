import { motion } from 'framer-motion'
import { ShieldCheck, Lock, Activity, FileText } from 'lucide-react'

const items = [
  {
    icon: ShieldCheck,
    title: 'Bank-grade Encryption',
    description: 'Your health records are protected with enterprise-level security.',
    tone: 'bg-primary-100 text-primary dark:bg-primary-900/50 dark:text-primary-300',
  },
  {
    icon: Lock,
    title: 'Privacy by Design',
    description: 'You control what is shared, stored, and exported.',
    tone: 'bg-accent-mint-400/20 text-accent-mint-600 dark:bg-accent-mint-500/20 dark:text-accent-mint-400',
  },
  {
    icon: Activity,
    title: 'Clinical Precision',
    description: 'Trends are organized for meaningful long-term insights.',
    tone: 'bg-accent-pink-400/20 text-accent-pink-600 dark:bg-accent-pink-500/20 dark:text-accent-pink-400',
  },
  {
    icon: FileText,
    title: 'Doctor-ready Reports',
    description: 'Generate professional summaries for appointments and follow-ups.',
    tone: 'bg-secondary-400/20 text-secondary-600 dark:bg-secondary-500/20 dark:text-secondary-400',
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
}

const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function TrustedStrip() {
  return (
    <section className="w-full border-y border-gray-100 bg-background dark:border-border-dark dark:bg-background-dark">
      <div className="container-page py-16 sm:py-20">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted dark:text-muted-dark"
        >
          Trusted architecture for your peace of mind
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={itemAnim}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex flex-col items-center rounded-2xl p-6 text-center transition-colors duration-200 hover:bg-surface dark:hover:bg-surface-dark/60"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full ${item.tone}`}
              >
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-text dark:text-text-dark">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muted-dark">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

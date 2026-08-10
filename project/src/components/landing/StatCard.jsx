import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

const ACCENTS = {
  green: {
    icon: 'bg-accent-mint-400/20 text-accent-mint-600',
    bar: 'bg-accent-mint-500',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(52,211,153,0.3)]',
  },
  purple: {
    icon: 'bg-primary-100 text-primary',
    bar: 'bg-primary-500',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(124,58,237,0.3)]',
  },
  blue: {
    icon: 'bg-blue-100 text-blue-600',
    bar: 'bg-blue-500',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(59,130,246,0.3)]',
  },
  cyan: {
    icon: 'bg-cyan-100 text-cyan-600',
    bar: 'bg-cyan-500',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(6,182,212,0.3)]',
  },
}

export default function StatCard({ icon: Icon, label, value, accent = 'purple', index = 0 }) {
  const tone = ACCENTS[accent] || ACCENTS.purple

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className={classNames(
        'rounded-2xl border border-primary-50 bg-surface p-4 shadow-card transition-all duration-300 dark:border-border-dark dark:bg-surface-dark',
        tone.glow,
      )}
    >
      <div className="flex items-center justify-between">
        <span className={classNames('flex h-9 w-9 items-center justify-center rounded-xl', tone.icon)}>
          <Icon className="h-4 w-4" />
        </span>
        <span className={classNames('h-1.5 w-1.5 rounded-full', tone.bar)} />
      </div>
      <p className="mt-3 text-xs font-medium text-muted dark:text-muted-dark">{label}</p>
      <p className="mt-0.5 text-xl font-bold text-text dark:text-text-dark">{value}</p>
    </motion.div>
  )
}

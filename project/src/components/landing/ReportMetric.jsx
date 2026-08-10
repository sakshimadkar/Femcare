import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

const TONES = {
  purple: { dot: 'bg-primary-500', text: 'text-primary dark:text-primary-300', bg: 'bg-primary-50 dark:bg-primary-900/40' },
  green: { dot: 'bg-accent-mint-500', text: 'text-accent-mint-600 dark:text-accent-mint-400', bg: 'bg-accent-mint-400/20 dark:bg-accent-mint-500/20' },
  blue: { dot: 'bg-blue-500', text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/30' },
  pink: { dot: 'bg-accent-pink-500', text: 'text-accent-pink-600 dark:text-accent-pink-400', bg: 'bg-accent-pink-400/20 dark:bg-accent-pink-500/20' },
}

export default function ReportMetric({ icon: Icon, label, value, accent = 'purple', index = 0 }) {
  const tone = TONES[accent] || TONES.purple

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      className="rounded-xl border border-primary-50 bg-surface p-3.5 dark:border-border-dark dark:bg-surface-dark"
    >
      <div className="flex items-center gap-2">
        <span className={classNames('flex h-7 w-7 items-center justify-center rounded-lg', tone.bg, tone.text)}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="text-xs font-medium text-muted dark:text-muted-dark">{label}</span>
      </div>
      <p className={classNames('mt-2 text-lg font-bold leading-none', tone.text)}>{value}</p>
    </motion.div>
  )
}

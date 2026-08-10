import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

const ACCENTS = {
  purple: { ring: '#7C3AED', text: 'text-primary dark:text-primary-300', glow: 'rgba(124,58,237,0.25)' },
  pink: { ring: '#FF8DAA', text: 'text-accent-pink-600 dark:text-accent-pink-400', glow: 'rgba(255,141,170,0.25)' },
  cyan: { ring: '#06B6D4', text: 'text-cyan-600 dark:text-cyan-400', glow: 'rgba(6,182,212,0.25)' },
}

function CircleProgress({ percentage, color }) {
  const radius = 26
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
      <circle
        cx="32" cy="32" r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        className="text-primary-50 dark:text-border-dark"
      />
      <motion.circle
        cx="32" cy="32" r={radius}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
      />
    </svg>
  )
}

export default function ProgressCard({ icon: Icon, label, percentage, accent = 'purple', index = 0 }) {
  const tone = ACCENTS[accent] || ACCENTS.purple

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{
        y: -4,
        boxShadow: [
          `0 8px 24px -4px ${tone.glow}`,
          `0 16px 48px -4px ${tone.glow}`,
          `0 8px 24px -4px ${tone.glow}`,
        ],
        transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="flex flex-col items-center rounded-2xl border border-primary-50 bg-surface p-5 shadow-card dark:border-border-dark dark:bg-surface-dark"
    >
      <div className="flex items-center gap-2 self-start">
        <span className={classNames('flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-900/40', tone.text)}>
          <Icon className="h-4 w-4" />
        </span>
        <span className="text-sm font-medium text-text dark:text-text-dark">{label}</span>
      </div>

      <div className="relative mt-4 flex items-center justify-center">
        <CircleProgress percentage={percentage} color={tone.ring} />
        <span className={classNames('absolute text-sm font-bold', tone.text)}>
          {percentage}%
        </span>
      </div>
    </motion.div>
  )
}

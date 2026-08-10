import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

const TONES = {
  purple: {
    dot: 'bg-primary-500',
    ring: 'bg-primary-100 text-primary dark:bg-primary-900/40 dark:text-primary-300',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(124,58,237,0.35)] hover:border-primary-300 dark:hover:border-primary-700',
  line: 'bg-primary-200 dark:bg-primary-800',
  icon: 'text-primary dark:text-primary-300',
  badge: 'bg-primary-50 text-primary dark:bg-primary-900/40 dark:text-primary-300',
  border: 'border-primary-100 dark:border-primary-900/40',
  bg: 'bg-white dark:bg-surface-dark/70',
  text: 'text-primary dark:text-primary-300',
  hoverBg: 'hover:bg-primary-50/60 dark:hover:bg-primary-900/30',
  hoverBorder: 'hover:border-primary-300 dark:hover:border-primary-700',
    },
  blue: {
    dot: 'bg-blue-500',
    ring: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(59,130,246,0.35)] hover:border-blue-300 dark:hover:border-blue-700',
    line: 'bg-blue-200 dark:bg-blue-800',
    icon: 'text-blue-600 dark:text-blue-300',
    badge: 'bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
    border: 'border-blue-100 dark:border-blue-900/40',
    bg: 'bg-white dark:bg-surface-dark/70',
    text: 'text-blue-600 dark:text-blue-300',
    hoverBg: 'hover:bg-blue-50/60 dark:hover:bg-blue-900/30',
    hoverBorder: 'hover:border-blue-300 dark:hover:border-blue-700',
  },
  pink: {
    dot: 'bg-accent-pink-500',
    ring: 'bg-accent-pink-400/20 text-accent-pink-600 dark:bg-accent-pink-500/20 dark:text-accent-pink-400',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(255,141,170,0.35)] hover:border-accent-pink-400 dark:hover:border-accent-pink-600',
    line: 'bg-accent-pink-400/40 dark:bg-accent-pink-600/40',
    icon: 'text-accent-pink-600 dark:text-accent-pink-400',
    badge: 'bg-accent-pink-400/20 text-accent-pink-600 dark:bg-accent-pink-500/20 dark:text-accent-pink-400',
    border: 'border-accent-pink-400/30 dark:border-accent-pink-600/30',
    bg: 'bg-white dark:bg-surface-dark/70',
    text: 'text-accent-pink-600 dark:text-accent-pink-400',
    hoverBg: 'hover:bg-accent-pink-50/60 dark:hover:bg-accent-pink-900/20',
    hoverBorder: 'hover:border-accent-pink-400 dark:hover:border-accent-pink-600',
  },
  indigo: {
    dot: 'bg-indigo-500',
    ring: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(79,70,229,0.35)] hover:border-indigo-300 dark:hover:border-indigo-700',
    line: 'bg-indigo-200 dark:bg-indigo-800',
    icon: 'text-indigo-600 dark:text-indigo-300',
    badge: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
    border: 'border-indigo-100 dark:border-indigo-900/40',
    bg: 'bg-white dark:bg-surface-dark/70',
    text: 'text-indigo-600 dark:text-indigo-300',
    hoverBg: 'hover:bg-indigo-50/60 dark:hover:bg-indigo-900/30',
    hoverBorder: 'hover:border-indigo-300 dark:hover:border-indigo-700',
  },
  gradient: {
    dot: 'bg-gradient-to-br from-primary to-accent-pink-500',
    ring: 'bg-gradient-to-br from-primary-100 to-accent-pink-400/20 text-primary dark:from-primary-900/40 dark:to-accent-pink-500/20 dark:text-primary-300',
    glow: 'hover:shadow-[0_12px_36px_-8px_rgba(124,58,237,0.4)] hover:border-primary-300 dark:hover:border-primary-700',
    line: 'bg-gradient-to-b from-primary-300 to-accent-pink-400/40 dark:from-primary-700 dark:to-accent-pink-600/40',
    icon: 'text-primary dark:text-primary-300',
    badge: 'bg-gradient-to-r from-primary-50 to-accent-pink-400/20 text-primary dark:from-primary-900/40 dark:to-accent-pink-500/20 dark:text-primary-300',
    border: 'border-primary-100 dark:border-primary-900/40',
    bg: 'bg-white dark:bg-surface-dark/70',
    text: 'text-primary dark:text-primary-300',
    hoverBg: 'hover:bg-primary-50/60 dark:hover:bg-primary-900/30',
    hoverBorder: 'hover:border-primary-300 dark:hover:border-primary-700',
  },
}

export default function TimelineEvent({ event, index, isLast }) {
  const tone = TONES[event.tone] || TONES.purple
  const Icon = event.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: 'easeOut' }}
      className="relative flex gap-5"
    >
      <div className="flex flex-col items-center">
        <motion.div
          whileHover={{ scale: 1.15 }}
          className={classNames(
            'relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl ring-4 ring-white dark:ring-surface-dark transition-shadow duration-300',
            tone.ring,
          )}
        >
          <Icon className={classNames('h-5 w-5', tone.icon)} />
          <span className={classNames(
            'absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ring-2 ring-white dark:ring-surface-dark',
            tone.dot,
          )} />
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.2, ease: 'easeOut' }}
            className={classNames('mt-2 w-0.5 flex-1 origin-top rounded-full', tone.line)}
            style={{ minHeight: '2.5rem' }}
          />
        )}
      </div>

      <motion.div
        whileHover={{ y: -4, scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className={classNames(
          'mb-4 flex-1 cursor-pointer rounded-2xl border p-5 backdrop-blur-sm transition-all duration-300',
          tone.border,
          tone.bg,
          tone.glow,
          tone.hoverBg,
          tone.hoverBorder,
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className={classNames('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', tone.badge)}>
            {event.date}
          </span>
          <span className={classNames('text-xs font-medium', tone.text)}>
            {event.tag}
          </span>
        </div>
        <h3 className="mt-3 text-base font-bold text-text dark:text-text-dark">
          {event.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-muted-dark">
          {event.description}
        </p>
      </motion.div>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import TimelineEvent from './TimelineEvent'

export default function TimelineCard({ events }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative rounded-[32px] border border-primary-100 bg-surface/80 p-6 shadow-[0_30px_60px_-15px_rgba(124,58,237,0.15)] backdrop-blur-xl sm:p-8 dark:border-border-dark dark:bg-surface-dark/80"
    >
      <div className="flex items-center justify-between pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-muted-dark">
            Health Journey
          </p>
          <p className="mt-1 text-lg font-bold text-text dark:text-text-dark">
            July 2025
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-mint-400/20 px-3 py-1 text-xs font-semibold text-accent-mint-600 dark:bg-accent-mint-500/20 dark:text-accent-mint-400">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-mint-500" />
          Active
        </span>
      </div>

      <div className="relative">
        {events.map((event, i) => (
          <TimelineEvent
            key={event.title}
            event={event}
            index={i}
            isLast={i === events.length - 1}
          />
        ))}
      </div>
    </motion.div>
  )
}

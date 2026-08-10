import { motion } from 'framer-motion'

export default function ReportSummaryCard({ title, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      className="rounded-xl border border-primary-50 bg-primary-50/30 p-4 dark:border-border-dark dark:bg-primary-900/20"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-muted-dark">
        {title}
      </p>
      <div className="mt-3">{children}</div>
    </motion.div>
  )
}

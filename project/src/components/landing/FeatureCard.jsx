import { motion } from 'framer-motion'

const cardAnim = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function FeatureCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      variants={cardAnim}
      whileHover={{
        y: -8,
        transition: { type: 'spring', stiffness: 300, damping: 22 },
      }}
      className="group relative cursor-pointer rounded-[28px] p-[1px] transition-shadow duration-300 hover:shadow-[0_20px_50px_-12px_rgba(124,58,237,0.18)] dark:hover:shadow-[0_20px_50px_-12px_rgba(124,58,237,0.35)]"
    >
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-primary-200/60 via-accent-pink-300/40 to-primary-100/30 opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:from-primary-700/40 dark:via-accent-pink-600/30 dark:to-primary-800/30" />
      <div className="relative flex flex-col rounded-[27px] border border-white/60 bg-white/70 p-7 backdrop-blur-xl transition-colors duration-300 group-hover:bg-white/80 dark:border-border-dark dark:bg-surface-dark/70 dark:group-hover:bg-surface-dark/80 sm:p-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-100 to-accent-pink-100 text-primary transition-transform duration-300 group-hover:scale-110 dark:from-primary-900/50 dark:to-accent-pink-500/20 dark:text-primary-300">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-6 text-lg font-bold text-text dark:text-text-dark">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muted-dark">{description}</p>
      </div>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { classNames } from '../../utils/helpers'

const AVATAR_GRADIENTS = [
  'from-primary-400 to-accent-pink-400',
  'from-cyan-400 to-primary-400',
  'from-accent-pink-400 to-amber-400',
]

export default function TestimonialCard({ name, age, occupation, review, index = 0 }) {
  const gradient = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length]
  const initials = name.split(' ').map((n) => n[0]).join('')

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="flex flex-col rounded-[28px] border border-white/60 bg-white/50 p-7 shadow-[0_8px_30px_-12px_rgba(124,58,237,0.15)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_20px_50px_-12px_rgba(124,58,237,0.22)]"
    >
      <div className="flex items-center gap-4">
        <span
          className={classNames(
            'flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-base font-bold text-white shadow-md',
            gradient,
          )}
        >
          {initials}
        </span>
        <div>
          <p className="text-base font-semibold text-text">{name}</p>
          <p className="text-sm text-muted">
            {age} years · {occupation}
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>

      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-text/80">
        "{review}"
      </p>
    </motion.div>
  )
}

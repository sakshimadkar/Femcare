import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, FileText, Sparkles, Star } from 'lucide-react'

const STATS = [
  { icon: Users, label: 'Active Users', value: 15, suffix: 'K+' },
  { icon: FileText, label: 'Reports Generated', value: 50, suffix: 'K+' },
  { icon: Sparkles, label: 'AI Insights Delivered', value: 1, suffix: 'M+' },
  { icon: Star, label: 'Average User Rating', value: 4.9, suffix: '★', isDecimal: true },
]

function Counter({ value, isDecimal = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    const duration = 1600
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setCount(value)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(1) : Math.floor(count)}
    </span>
  )
}

export default function CommunityStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
    >
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' }}
          whileHover={{ y: -4 }}
          className="flex flex-col items-center rounded-2xl border border-white/60 bg-white/50 p-6 text-center shadow-sm backdrop-blur-xl transition-shadow hover:shadow-md"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-accent-pink-100 text-primary">
            <s.icon className="h-5 w-5" />
          </span>
          <p className="mt-4 text-3xl font-bold text-text">
            <Counter value={s.value} isDecimal={s.isDecimal} />
            {s.suffix}
          </p>
          <p className="mt-1 text-sm text-muted">{s.label}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

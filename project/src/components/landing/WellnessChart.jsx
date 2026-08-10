import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

const data = [
  { day: 'Mon', score: 72 },
  { day: 'Tue', score: 78 },
  { day: 'Wed', score: 75 },
  { day: 'Thu', score: 84 },
  { day: 'Fri', score: 88 },
  { day: 'Sat', score: 90 },
  { day: 'Sun', score: 92 },
]

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-primary-100 bg-surface px-3 py-2 shadow-card dark:border-border-dark dark:bg-surface-dark">
      <p className="text-xs font-semibold text-text dark:text-text-dark">{label}</p>
      <p className="text-xs text-primary dark:text-primary-300">
        Score: {payload[0].value}
      </p>
    </div>
  )
}

export default function WellnessChart() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="rounded-2xl border border-primary-50 bg-surface p-5 shadow-card dark:border-border-dark dark:bg-surface-dark"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-text dark:text-text-dark">Wellness Score</p>
          <p className="text-xs text-muted dark:text-muted-dark">Last 7 days</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-mint-400/20 px-2.5 py-0.5 text-xs font-semibold text-accent-mint-600 dark:bg-accent-mint-500/20 dark:text-accent-mint-400">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-mint-500" />
          +20% up
        </span>
      </div>

      <div className="mt-4 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
            <defs>
              <linearGradient id="wellnessStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#FF8DAA" />
              </linearGradient>
              <linearGradient id="wellnessFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#FF8DAA" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.08)" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 11, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[60, 100]}
              tick={{ fontSize: 11, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(124,58,237,0.15)' }} />
            <Area
              type="monotone"
              dataKey="score"
              stroke="url(#wellnessStroke)"
              strokeWidth={2.5}
              fill="url(#wellnessFill)"
              dot={{ r: 3, fill: '#7C3AED', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#7C3AED', strokeWidth: 2, stroke: '#fff' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

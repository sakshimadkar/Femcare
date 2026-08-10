import { motion } from 'framer-motion'
import Card from '../components/ui/Card'
import SectionTitle from '../components/ui/SectionTitle'
import Badge from '../components/ui/Badge'

const SUMMARY_CARDS = [
  { title: 'Cycle Day', value: '—', tone: 'pink' },
  { title: 'Next Period', value: '—', tone: 'primary' },
  { title: 'Hydration', value: '—', tone: 'mint' },
  { title: 'Sleep', value: '—', tone: 'secondary' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">An overview of your health at a glance.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_CARDS.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">{card.title}</span>
                <Badge tone={card.tone}>•</Badge>
              </div>
              <p className="mt-3 text-3xl font-bold text-text">{card.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <SectionTitle
          align="left"
          title="Recent activity"
          subtitle="[Dashboard activity placeholder]"
        />
        <p className="mt-4 text-sm text-muted">No activity yet.</p>
      </Card>
    </div>
  )
}

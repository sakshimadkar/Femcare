import { motion } from 'framer-motion'
import { FileText, User, CalendarDays, Clock, Activity, Sparkles, Eye, Download } from 'lucide-react'
import ReportSummaryCard from './ReportSummaryCard'
import ReportMetric from './ReportMetric'

const symptoms = ['Mild cramps', 'Fatigue', 'Acne', 'Mood swings']
const medications = ['Metformin', 'Vitamin D', 'Omega 3']

export default function ReportPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: [0, -10, 0] }}
      transition={{
        opacity: { duration: 0.6, ease: 'easeOut' },
        y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden rounded-[32px] border border-primary-100 bg-surface p-6 shadow-[0_30px_60px_-15px_rgba(124,58,237,0.18)] sm:p-8 dark:border-border-dark dark:bg-surface-dark"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary-100/40 blur-3xl dark:bg-primary-900/20" />

      <div className="relative">
        <div className="flex items-center justify-between border-b border-primary-50 pb-5 dark:border-border-dark">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent-pink-500 text-white shadow-md">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-bold text-text dark:text-text-dark">FemCare Health Report</p>
              <p className="text-xs text-muted dark:text-muted-dark">Professional medical summary</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-mint-400/20 px-2.5 py-1 text-xs font-semibold text-accent-mint-600 dark:bg-accent-mint-500/20 dark:text-accent-mint-400">
            <Activity className="h-3 w-3" /> Verified
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary dark:text-primary-300" />
            <div>
              <p className="text-[11px] text-muted dark:text-muted-dark">Patient</p>
              <p className="text-sm font-semibold text-text dark:text-text-dark">Sarah Johnson</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary dark:text-primary-300" />
            <div>
              <p className="text-[11px] text-muted dark:text-muted-dark">Period</p>
              <p className="text-sm font-semibold text-text dark:text-text-dark">June 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary dark:text-primary-300" />
            <div>
              <p className="text-[11px] text-muted dark:text-muted-dark">Generated</p>
              <p className="text-sm font-semibold text-text dark:text-text-dark">Today</p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <ReportMetric icon={Activity} label="Overall Wellness" value="92%" accent="green" index={0} />
          <ReportMetric icon={CalendarDays} label="Cycle Regularity" value="Improving" accent="purple" index={1} />
          <ReportMetric icon={Clock} label="Sleep Average" value="7h 48m" accent="blue" index={2} />
          <ReportMetric icon={Sparkles} label="Hydration" value="6.8 L/wk" accent="pink" index={3} />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <ReportSummaryCard title="Recent Symptoms" delay={0.1}>
            <ul className="space-y-2">
              {symptoms.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-text dark:text-text-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-pink-500" />
                  {s}
                </li>
              ))}
            </ul>
          </ReportSummaryCard>

          <ReportSummaryCard title="Medication" delay={0.18}>
            <ul className="space-y-2">
              {medications.map((m) => (
                <li key={m} className="flex items-center gap-2 text-sm text-text dark:text-text-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                  {m}
                </li>
              ))}
            </ul>
          </ReportSummaryCard>
        </div>

        <div className="mt-4">
          <ReportSummaryCard title="AI Summary" delay={0.26}>
            <div className="flex gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-primary dark:text-primary-300" />
              <p className="text-sm italic leading-relaxed text-text dark:text-text-dark">
                "This month shows improved hydration consistency and better
                sleep quality. Fatigue episodes have decreased compared to the
                previous cycle."
              </p>
            </div>
          </ReportSummaryCard>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-primary-200 bg-primary-50 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-100 dark:border-primary-700 dark:bg-primary-900/40 dark:text-primary-300 dark:hover:bg-primary-900/60">
            <Eye className="h-4 w-4" /> Preview Report
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent-pink-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02]">
            <Download className="h-4 w-4" /> Download PDF
          </button>
        </div>
      </div>
    </motion.div>
  )
}

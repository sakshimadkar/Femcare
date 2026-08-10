import { motion } from 'framer-motion'
import { FileText, ClipboardCheck, ShieldCheck, Download, BarChart3 } from 'lucide-react'
import Badge from '../ui/Badge'
import ReportPreview from './ReportPreview'

const bullets = [
  { icon: FileText, title: 'Monthly Summary', description: 'A clean, dated overview of every tracked metric for quick reference.' },
  { icon: ClipboardCheck, title: 'Medication History', description: 'Full adherence log so your doctor knows what worked and what didn\'t.' },
  { icon: ShieldCheck, title: 'Secure Sharing', description: 'Share reports privately with your healthcare provider, on your terms.' },
  { icon: Download, title: 'PDF Export', description: 'Download a polished, print-ready report in one click for any visit.' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function DoctorReports() {
  return (
    <section
      id="doctor-reports"
      className="bg-gradient-to-b from-white via-primary-50/30 to-white py-20 sm:py-28 dark:bg-gradient-to-b dark:from-background-dark dark:via-primary-900/10 dark:to-background-dark"
    >
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Badge tone="pink" className="mb-5">
              <BarChart3 className="mr-1.5 h-3 w-3" /> DOCTOR READY REPORTS
            </Badge>
            <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl dark:text-text-dark">
              Walk into every appointment
              <br />
              <span className="bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
                fully prepared.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted dark:text-muted-dark">
              FemCare automatically organizes your cycle history, symptoms,
              medications, hydration, sleep, wellness trends and AI insights
              into professional reports that are easy to review during
              consultations.
            </p>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-10 grid gap-5 sm:grid-cols-2"
            >
              {bullets.map((b) => (
                <motion.div
                  key={b.title}
                  variants={itemAnim}
                  whileHover={{
                    y: -4,
                    boxShadow: [
                      '0 8px 24px -4px rgba(124,58,237,0.2)',
                      '0 16px 48px -4px rgba(124,58,237,0.35)',
                      '0 8px 24px -4px rgba(124,58,237,0.2)',
                    ],
                    transition: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="flex cursor-pointer items-start gap-4 rounded-2xl border border-gray-100 bg-white/60 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-primary-200 hover:bg-primary-50/40 dark:border-border-dark dark:bg-surface-dark/60 dark:hover:border-primary-700 dark:hover:bg-primary-900/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-accent-pink-100 text-primary dark:from-primary-900/50 dark:to-accent-pink-500/20 dark:text-primary-300">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-text dark:text-text-dark">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted dark:text-muted-dark">{b.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <div>
            <ReportPreview />
          </div>
        </div>
      </div>
    </section>
  )
}

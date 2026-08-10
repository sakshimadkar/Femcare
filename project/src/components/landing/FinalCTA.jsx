import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Badge from '../ui/Badge'
import { ROUTES } from '../../constants/app'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/30 to-white py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container-page"
      >
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-primary to-accent-pink-500 px-6 py-16 text-center shadow-[0_25px_60px_-15px_rgba(124,58,237,0.4)] sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-accent-pink-300/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <Sparkles className="mr-1.5 h-3 w-3" /> Your health journey starts here
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Understand your body.
              <br />
              Build better habits.
              <br />
              <span className="bg-gradient-to-r from-white to-accent-pink-100 bg-clip-text text-transparent">
                Feel more in control.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90">
              Bring your cycle, symptoms, wellness habits, medications, and
              health insights together in one intelligent platform.
            </p>

            <div className="mt-9 flex flex-col items-center gap-4">
              <Link
                to={ROUTES.signup}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-primary shadow-lg transition-transform hover:scale-[1.03]"
              >
                Start Your FemCare Journey <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-sm text-white/80">
                Free to get started • Your data stays under your control
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

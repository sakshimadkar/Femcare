import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { ROUTES } from '../../constants/app'

export default function CTA() {
  return (
    <section id="contact" className="container-page py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent-pink-500 px-6 py-16 text-center shadow-glow"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          [CTA heading placeholder]
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/90">
          [CTA subtitle placeholder]
        </p>
        <div className="mt-8">
          <Button
            as={Link}
            to={ROUTES.signup}
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
          >
            Get Started <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>
    </section>
  )
}

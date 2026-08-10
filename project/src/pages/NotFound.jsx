import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import Button from '../components/ui/Button'
import { ROUTES } from '../constants/app'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-7xl font-bold bg-gradient-to-r from-primary to-accent-pink-500 bg-clip-text text-transparent">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold text-text">Page not found</h1>
        <p className="mt-2 text-sm text-muted">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Button as={Link} to={ROUTES.landing} className="mt-6">
          <Home className="h-4 w-4" /> Back home
        </Button>
      </motion.div>
    </div>
  )
}

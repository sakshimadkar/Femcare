import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User } from 'lucide-react'
import Logo from '../components/common/Logo'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { ROUTES } from '../constants/app'

export default function Signup() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-2xl bg-surface p-8 shadow-card border border-primary-50"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo showText={false} className="mb-3" />
          <h1 className="text-2xl font-bold text-text">Create your account</h1>
          <p className="mt-1 text-sm text-muted">Start your wellness journey with FemCare</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-9 h-4 w-4 text-muted" />
            <Input label="Full name" type="text" placeholder="" className="pl-9" />
          </div>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-9 h-4 w-4 text-muted" />
            <Input label="Email" type="email" placeholder="you@example.com" className="pl-9" />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-9 h-4 w-4 text-muted" />
            <Input label="Password" type="password" placeholder="••••••••" className="pl-9" />
          </div>
          <Button type="submit" className="w-full">Create account</Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to={ROUTES.login} className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

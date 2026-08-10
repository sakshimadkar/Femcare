import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { APP_CONFIG } from '../../constants/app'
import { classNames } from '../../utils/helpers'

export default function Logo({ to = '/', className = '', showText = true }) {
  return (
    <Link to={to} className={classNames('inline-flex items-center gap-2', className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent-pink-500 text-white shadow-glow">
        <Heart className="h-5 w-5" fill="currentColor" />
      </span>
      {showText && (
        <span className="text-xl font-bold tracking-tight text-text">
          {APP_CONFIG.name}
        </span>
      )}
    </Link>
  )
}

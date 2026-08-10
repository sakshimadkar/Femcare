import { classNames } from '../../utils/helpers'

const TONES = {
  primary: 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  secondary: 'bg-secondary-400/20 text-secondary-600',
  pink: 'bg-accent-pink-400/20 text-accent-pink-600 dark:bg-accent-pink-500/20 dark:text-accent-pink-400',
  mint: 'bg-accent-mint-400/20 text-accent-mint-600 dark:bg-accent-mint-500/20 dark:text-accent-mint-400',
  neutral: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300',
}

export default function Badge({ children, tone = 'primary', className = '' }) {
  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

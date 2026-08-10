import { forwardRef } from 'react'
import { classNames } from '../../utils/helpers'

const VARIANTS = {
  primary:
    'bg-primary text-white hover:bg-primary-700 focus-visible:ring-primary-500',
  secondary:
    'bg-secondary-500 text-white hover:bg-secondary-600 focus-visible:ring-secondary-500',
  accent:
    'bg-accent-pink-500 text-white hover:bg-accent-pink-600 focus-visible:ring-accent-pink-500',
  outline:
    'border border-primary-300 text-primary bg-transparent hover:bg-primary-50 focus-visible:ring-primary-500',
  ghost:
    'text-text hover:bg-primary-50 focus-visible:ring-primary-500',
  danger:
    'bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
  icon: 'p-2.5',
}

const Button = forwardRef(function Button(
  {
    children,
    className = '',
    variant = 'primary',
    size = 'md',
    as: Component = 'button',
    ...props
  },
  ref,
) {
  const classes = classNames(
    'inline-flex items-center justify-center rounded-xl font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
    VARIANTS[variant],
    SIZES[size],
    className,
  )

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  )
})

export default Button

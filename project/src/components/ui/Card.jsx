import { classNames } from '../../utils/helpers'

export function Card({ children, className = '', as: Component = 'div', ...props }) {
  return (
    <Component
      className={classNames(
        'rounded-2xl bg-surface shadow-card border border-primary-50 p-6 dark:bg-surface-dark dark:border-border-dark',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}

export function CardHeader({ children, className = '' }) {
  return <div className={classNames('mb-4', className)}>{children}</div>
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={classNames('text-lg font-semibold text-text dark:text-text-dark', className)}>
      {children}
    </h3>
  )
}

export function CardContent({ children, className = '' }) {
  return <div className={classNames('text-muted dark:text-muted-dark', className)}>{children}</div>
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={classNames('mt-4 flex items-center', className)}>
      {children}
    </div>
  )
}

export default Card

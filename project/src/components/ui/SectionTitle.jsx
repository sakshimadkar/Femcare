import { classNames } from '../../utils/helpers'

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment =
    align === 'center' ? 'text-center mx-auto' : align === 'left' ? 'text-left' : 'text-right'
  return (
    <div className={classNames('max-w-2xl', alignment, className)}>
      {eyebrow && (
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-primary-600 mb-2 dark:text-primary-300">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-text dark:text-text-dark">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-muted leading-relaxed dark:text-muted-dark">{subtitle}</p>
      )}
    </div>
  )
}

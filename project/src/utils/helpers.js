export function formatDate(date, opts = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-US', opts).format(new Date(date))
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

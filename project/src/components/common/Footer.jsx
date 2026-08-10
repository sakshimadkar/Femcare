import { Link } from 'react-router-dom'
import { Heart, Globe, Mail, Share2 } from 'lucide-react'
import Logo from './Logo'
import { APP_CONFIG, ROUTES } from '../../constants/app'

const FOOTER_SECTIONS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'AI Companion', to: '/#ai' },
      { label: 'Dashboard', to: ROUTES.dashboard },
      { label: 'Health Tracking', to: '/#features' },
      { label: 'Reports', to: '/#doctor-reports' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Health Insights', to: '/#ai' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Help Center', to: '/' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About FemCare', to: '/' },
      { label: 'Privacy', to: '/' },
      { label: 'Terms', to: '/' },
    ],
  },
]

const SOCIALS = [
  { icon: Globe, label: 'GitHub', href: 'https://github.com' },
  { icon: Mail, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Share2, label: 'Instagram', href: 'https://instagram.com' },
]

export default function Footer() {
  return (
    <footer className="border-t border-primary-50 bg-surface dark:border-border-dark dark:bg-surface-dark">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted dark:text-muted-dark">
              An intelligent women's health companion designed to help you
              understand your health journey and build better everyday habits.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary-50 text-muted transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary dark:border-border-dark dark:hover:border-primary-700 dark:hover:bg-primary-900/30 dark:hover:text-primary-300"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-text dark:text-text-dark">
                {section.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition-colors hover:text-primary dark:text-muted-dark dark:hover:text-primary-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-2 border-t border-primary-50 pt-6 dark:border-border-dark">
          <Heart className="h-3.5 w-3.5 text-accent-pink-500" />
          <p className="text-xs text-muted dark:text-muted-dark">
            FemCare is not a medical diagnosis or emergency service.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted dark:text-muted-dark">
            &copy; {new Date().getFullYear()} {APP_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/"
              className="text-xs text-muted transition-colors hover:text-primary dark:text-muted-dark dark:hover:text-primary-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/"
              className="text-xs text-muted transition-colors hover:text-primary dark:text-muted-dark dark:hover:text-primary-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

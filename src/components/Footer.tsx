import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

interface FooterProps {
  isHome?: boolean
}

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/research', label: 'research' },
  { to: '/publications', label: 'publications' },
  { to: '/talks', label: 'talks' },
  { to: '/projects', label: 'projects' },
  { to: '/cv', label: 'CV' },
]

export function Footer({ isHome = false }: FooterProps) {
  const { pathname } = useLocation()
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  return (
    <footer className="w-full max-w-2xl mx-auto px-6 py-8 border-t border-neutral-200 text-sm text-neutral-500 no-print">
      {!isHome && (
        <p className="mb-3 leading-relaxed text-neutral-600">
          Elsewhere on this site:{' '}
          {navItems.map((item, idx) => {
            const isCurrent = normalizedPath === item.to
            const sep =
              idx === navItems.length - 1
                ? ''
                : idx === navItems.length - 2
                  ? ', and '
                  : ', '
            return (
              <span key={item.to}>
                {isCurrent ? (
                  <span className="text-neutral-950 font-medium">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="prose-link">
                    {item.label}
                  </Link>
                )}
                {sep}
              </span>
            )
          })}
          . Want to talk?{' '}
          <a
            href={profile.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            Book time
          </a>
          .
        </p>
      )}
      <p className="text-xs text-neutral-400">
        {profile.name} · {profile.location}
      </p>
    </footer>
  )
}

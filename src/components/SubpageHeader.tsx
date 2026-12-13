import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import type { ReactNode } from 'react'

interface SubpageHeaderProps {
  title: string
  subtitle?: string
  action?: ReactNode
}

export function SubpageHeader({ title, subtitle, action }: SubpageHeaderProps) {
  return (
    <header className="mb-10 sm:mb-12">
      <div className="mb-8 no-print">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-sm text-neutral-600 hover:text-neutral-950 transition-colors group"
        >
          <img
            src={profile.portrait}
            alt=""
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all"
          />
          <span className="font-medium text-neutral-900 group-hover:underline underline-offset-4 decoration-neutral-400">
            {profile.name}
          </span>
        </Link>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950">
          {title}
        </h1>
        {action && <div className="no-print">{action}</div>}
      </div>

      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-neutral-600">
          {subtitle}
        </p>
      )}
    </header>
  )
}

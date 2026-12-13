import type { ReactNode } from 'react'
import { Footer } from './Footer'

interface LayoutProps {
  children: ReactNode
  isHome?: boolean
}

export function Layout({ children, isHome = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-3 focus:py-1.5 focus:text-sm focus:text-neutral-900 focus:border focus:border-neutral-900 no-print"
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className="flex-1 w-full max-w-2xl mx-auto px-6 pt-14 pb-16 sm:pt-20 sm:pb-24"
      >
        {children}
      </main>

      <Footer isHome={isHome} />
    </div>
  )
}

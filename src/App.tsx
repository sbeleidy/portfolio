import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { CvPage } from './pages/CvPage'
import { ResearchPage } from './pages/ResearchPage'
import { PublicationsPage } from './pages/PublicationsPage'
import { TalksPage } from './pages/TalksPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export interface RouteMeta {
  title: string
  description: string
}

export const routeMeta: Record<string, RouteMeta> = {
  '/': {
    title: 'Saad Elbeleidy',
    description:
      'Software engineer, Human-Robot Interaction researcher, Executive Director at Peerbots, Deputy Executive Director at Semio Community, Researcher at Semio AI, and consultant for for-profit and non-profit organizations.',
  },
  '/cv': {
    title: 'CV — Saad Elbeleidy',
    description:
      'Interactive resume and curriculum vitae for Saad Elbeleidy across robotics leadership, research, engineering, teaching, and consulting.',
  },
  '/research': {
    title: 'Research Philosophy — Saad Elbeleidy',
    description:
      'Research philosophy and socio-technical values: centering human agency, surfacing invisible labor, and building open, interoperable tools for human-robot interaction.',
  },
  '/publications': {
    title: 'Publications — Saad Elbeleidy',
    description:
      'Peer-reviewed publications, companion paper websites, and PhD dissertation by Saad Elbeleidy.',
  },
  '/talks': {
    title: 'Talks — Saad Elbeleidy',
    description:
      'Invited talks, contributed presentations, panels, tutorials, and guest lectures by Saad Elbeleidy.',
  },
  '/projects': {
    title: 'Projects — Saad Elbeleidy',
    description:
      'Open-source social robotics platforms, developer tools, and side experiments by Saad Elbeleidy.',
  },
}

export const fallbackMeta: RouteMeta = {
  title: 'Page Not Found — Saad Elbeleidy',
  description: 'Personal website of Saad Elbeleidy.',
}

export function getMetaForPath(pathname: string): RouteMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return routeMeta[normalized] ?? fallbackMeta
}

const SITE_URL = 'https://saad.phd'

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector)
  if (el) {
    el.setAttribute('content', content)
  }
}

export function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const meta = getMetaForPath(normalized)
    const canonicalUrl =
      normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`

    document.title = meta.title
    setMetaContent('meta[name="description"]', meta.description)
    setMetaContent('meta[property="og:url"]', canonicalUrl)
    setMetaContent('meta[property="og:title"]', meta.title)
    setMetaContent('meta[property="og:description"]', meta.description)
    setMetaContent('meta[name="twitter:title"]', meta.title)
    setMetaContent('meta[name="twitter:description"]', meta.description)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl)
    }

    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cv" element={<CvPage />} />
      <Route path="/research" element={<ResearchPage />} />
      <Route path="/publications" element={<PublicationsPage />} />
      <Route path="/talks" element={<TalksPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'
import { PrinterIcon } from '../components/Icons'
import {
  education,
  experienceLenses,
  experiences,
  languages,
  type ExperienceLens,
} from '../data/experience'
import { profile } from '../data/profile'

function parseLensParam(raw: string | null): ExperienceLens | 'All' {
  if (!raw) return 'All'
  const lower = raw.trim().toLowerCase()
  const match = experienceLenses.find((lens) => lens.toLowerCase() === lower)
  return match ?? 'All'
}

export function CvPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeLens = parseLensParam(searchParams.get('lens'))
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set())

  function setActiveLens(lens: ExperienceLens | 'All') {
    const next = new URLSearchParams(searchParams)
    if (lens === 'All') {
      next.delete('lens')
    } else {
      next.set('lens', lens)
    }
    setSearchParams(next, { replace: true })
  }

  const visibleExperiences = useMemo(
    () => experiences.filter((item) => !item.hidden),
    []
  )

  const filteredExperiences = useMemo(() => {
    if (activeLens === 'All') return visibleExperiences
    return visibleExperiences.filter((item) =>
      item.lenses.includes(activeLens)
    )
  }, [activeLens, visibleExperiences])

  const allExpanded =
    filteredExperiences.length > 0 &&
    filteredExperiences.every((item) => expandedIds.has(item.id))

  function toggleItem(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  function toggleAll() {
    if (allExpanded) {
      setExpandedIds(new Set())
    } else {
      setExpandedIds(new Set(filteredExperiences.map((item) => item.id)))
    }
  }

  return (
    <Layout>
      {/* Print-only resume header */}
      <div className="hidden print-show mb-6 pb-4 border-b border-neutral-900">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight text-black">
            {profile.name}
          </h1>
          <span className="text-xs font-mono text-neutral-700">
            {profile.location}
          </span>
        </div>
        <p className="mt-1 text-xs text-neutral-700">
          saad.phd · linkedin.com/in/saadelbeleidy · github.com/sbeleidy
        </p>
      </div>

      <div className="no-print">
        <SubpageHeader
          title="CV"
          subtitle={`${profile.location} · Click any role to expand details, filter by lens, or print for a clean PDF copy.`}
          action={
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 border border-neutral-300 rounded hover:border-neutral-900 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              <PrinterIcon />
              <span>Print / PDF</span>
            </button>
          }
        />
      </div>

      {/* Lens Filters & Expand All */}
      <section aria-label="Experience">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter experience by lens"
          >
            {(['All', ...experienceLenses] as const).map((lens) => {
              const active = activeLens === lens
              return (
                <button
                  key={lens}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveLens(lens)}
                  className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                    active
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 border border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
                  }`}
                >
                  {lens}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="text-xs text-neutral-500 hover:text-neutral-950 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 cursor-pointer"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          Experience
        </h2>

        <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {filteredExperiences.map((item) => {
            const isExpanded = expandedIds.has(item.id)
            const panelId = `cv-panel-${item.id}`
            return (
              <li key={item.id} className="print-break-inside-avoid">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left py-3.5 flex items-baseline justify-between gap-4 group cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="font-medium text-neutral-950 group-hover:underline underline-offset-4 decoration-neutral-400">
                      {item.role}
                    </span>
                    <span className="text-neutral-400 mx-1.5">·</span>
                    <span className="text-neutral-700">{item.organization}</span>
                    {item.location && (
                      <span className="hidden sm:inline text-xs text-neutral-400 ml-2">
                        {item.location}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-3 shrink-0">
                    <span className="text-xs font-mono text-neutral-500">
                      {item.period}
                    </span>
                    <span
                      className="text-xs font-mono text-neutral-400 group-hover:text-neutral-900 w-3 text-center no-print"
                      aria-hidden="true"
                    >
                      {isExpanded ? '−' : '+'}
                    </span>
                  </div>
                </button>

                <div
                  id={panelId}
                  className={`${isExpanded ? 'block' : 'hidden'} print-show pb-4 pr-2 sm:pr-6`}
                >
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {item.summary}
                  </p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-neutral-600 list-disc pl-5">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs no-print">
                    {item.lenses.map((lens) => (
                      <span
                        key={lens}
                        className="font-mono text-neutral-400"
                      >
                        #{lens.toLowerCase()}
                      </span>
                    ))}
                    {item.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="prose-link"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Education */}
      <section aria-label="Education" className="mt-12">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          Education
        </h2>
        <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {education.map((edu) => (
            <li
              key={`${edu.degree}-${edu.period}`}
              className="py-3.5 print-break-inside-avoid"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div>
                  <span className="font-medium text-neutral-950">
                    {edu.degree}
                  </span>
                  <span className="text-neutral-400 mx-1.5">·</span>
                  <span className="text-neutral-700">{edu.institution}</span>
                </div>
                <span className="text-xs font-mono text-neutral-500 shrink-0">
                  {edu.period}
                </span>
              </div>
              {edu.note && (
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {edu.note}
                  {edu.link?.label && edu.link?.href && (
                    <>
                      {' '}
                      <a
                        href={edu.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="prose-link no-print"
                      >
                        {edu.link.label} ↗
                      </a>
                    </>
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Consulting */}
      <section aria-label="Consulting" className="mt-12 print-break-inside-avoid">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          Consulting &amp; Advisory
        </h2>
        <div className="border-t border-neutral-200 pt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
          <p>{profile.consulting.short}</p>
          <ul className="space-y-1.5 text-neutral-600 list-disc pl-5">
            <li>
              <strong className="font-medium text-neutral-900">
                For-profit:
              </strong>{' '}
              {profile.consulting.forProfit}
            </li>
            <li>
              <strong className="font-medium text-neutral-900">
                Non-profit &amp; research:
              </strong>{' '}
              {profile.consulting.nonProfit}
            </li>
          </ul>
          <p className="pt-1 no-print">
            <a
              href={profile.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="prose-link font-medium"
            >
              Book a conversation ↗
            </a>
          </p>
        </div>
      </section>

      {/* Languages */}
      <section aria-label="Languages" className="mt-10 print-break-inside-avoid">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          Languages
        </h2>
        <p className="border-t border-neutral-200 pt-3.5 text-sm text-neutral-700">
          {languages.map((lang, idx) => (
            <span key={lang.name}>
              <span className="font-medium text-neutral-900">{lang.name}</span>{' '}
              <span className="text-neutral-500">({lang.level})</span>
              {idx < languages.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </p>
      </section>
    </Layout>
  )
}

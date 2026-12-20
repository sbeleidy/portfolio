import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'
import { CheckIcon, CopyIcon } from '../components/Icons'
import {
  formatVenueBadge,
  hriTopics,
  publications,
  publicationTypes,
  type Publication,
  type PublicationTopic,
  type PublicationType,
} from '../data/publications'

function formatAuthor(author: string) {
  const isSaad = author.toLowerCase().includes('saad elbeleidy')
  if (isSaad) {
    return (
      <strong className="font-medium text-neutral-950">{author}</strong>
    )
  }
  return <span>{author}</span>
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to textarea fallback
    }
  }
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

function PublicationRow({ pub }: { pub: Publication }) {
  const [copied, setCopied] = useState(false)
  const [showAbstract, setShowAbstract] = useState(false)
  const [showBibtex, setShowBibtex] = useState(false)
  const hasAbstract = Boolean(pub.abstract?.trim())
  const hasBibtex = Boolean(pub.bibtex.trim())

  async function handleCopyBibtex() {
    if (!hasBibtex) return
    const ok = await copyTextToClipboard(pub.bibtex)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } else {
      setShowBibtex(true)
    }
  }

  return (
    <li className="py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-xs font-mono text-neutral-500">
          {formatVenueBadge(pub.venueShort, pub.year)}
        </span>
        <span className="text-xs font-mono text-neutral-400">{pub.year}</span>
      </div>

      <h3 className="mt-1 text-base font-medium leading-snug text-neutral-950">
        {pub.title}
      </h3>

      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
        {pub.authors.map((author, idx) => (
          <span key={`${pub.id}-${author}`}>
            {formatAuthor(author)}
            {idx < pub.authors.length - 1 ? ', ' : ''}
          </span>
        ))}
      </p>

      <p className="mt-1 text-xs text-neutral-500">{pub.venue}</p>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        {pub.links.paperSite && (
          <a
            href={pub.links.paperSite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-0.5 bg-neutral-950 text-white rounded hover:bg-neutral-800 transition-colors font-medium"
          >
            Paper Site ↗
          </a>
        )}
        {pub.links.pdf && (
          <a
            href={pub.links.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            PDF ↗
          </a>
        )}
        {pub.links.doi && (
          <a
            href={pub.links.doi}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            DOI ↗
          </a>
        )}
        {pub.links.studyPage && (
          <a
            href={pub.links.studyPage}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            Details ↗
          </a>
        )}
        {pub.links.video && (
          <a
            href={pub.links.video}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            Video ↗
          </a>
        )}
        {pub.links.blog && (
          <a
            href={pub.links.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            Blog ↗
          </a>
        )}
        {pub.links.code && (
          <a
            href={pub.links.code}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            Code ↗
          </a>
        )}

        {hasAbstract && (
          <button
            type="button"
            aria-expanded={showAbstract}
            aria-controls={`${pub.id}-abstract`}
            onClick={() => setShowAbstract((v) => !v)}
            className="text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
          >
            {showAbstract ? 'Hide Abstract' : 'Abstract'}
          </button>
        )}

        {hasBibtex && (
          <>
            <button
              type="button"
              onClick={handleCopyBibtex}
              className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? 'Copied BibTeX' : 'Copy BibTeX'}</span>
            </button>

            <button
              type="button"
              aria-expanded={showBibtex}
              aria-controls={`${pub.id}-bibtex`}
              onClick={() => setShowBibtex((v) => !v)}
              className="text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              {showBibtex ? 'Hide BibTeX' : 'BibTeX'}
            </button>
          </>
        )}
      </div>

      {showAbstract && hasAbstract && (
        <p
          id={`${pub.id}-abstract`}
          className="mt-3 p-3.5 bg-neutral-50 border border-neutral-200 rounded text-sm leading-relaxed text-neutral-600 whitespace-pre-line"
        >
          {pub.abstract}
        </p>
      )}

      {showBibtex && hasBibtex && (
        <pre
          id={`${pub.id}-bibtex`}
          className="mt-3 p-3 bg-neutral-50 border border-neutral-200 rounded text-xs font-mono text-neutral-700 overflow-x-auto leading-relaxed"
        >
          {pub.bibtex}
        </pre>
      )}
    </li>
  )
}

const allTopics: PublicationTopic[] = [...hriTopics, 'Machine Learning']
const hriYearSet = new Set(
  publications.filter((p) => p.category === 'hri').map((p) => p.year)
)
const allYearSet = new Set(publications.map((p) => p.year))

function parseTopicParam(raw: string | null): PublicationTopic | 'All' {
  if (!raw) return 'All'
  const lower = raw.trim().toLowerCase()
  return allTopics.find((t) => t.toLowerCase() === lower) ?? 'All'
}

function parseYearParam(raw: string | null): number | 'All' {
  if (!raw) return 'All'
  const num = Number(raw)
  return Number.isInteger(num) && allYearSet.has(num) ? num : 'All'
}

export function PublicationsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawTopic = parseTopicParam(searchParams.get('topic'))
  const rawYear = parseYearParam(searchParams.get('year'))
  const mlParam = searchParams.get('ml')
  const includeEarlierMl =
    mlParam === '1' ||
    mlParam === 'true' ||
    rawTopic === 'Machine Learning' ||
    (rawYear !== 'All' && !hriYearSet.has(rawYear))

  const mlCount = useMemo(
    () => publications.filter((p) => p.category === 'ml').length,
    []
  )

  const basePublications = useMemo(() => {
    return includeEarlierMl
      ? publications
      : publications.filter((p) => p.category === 'hri')
  }, [includeEarlierMl])

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(basePublications.map((p) => p.year)))
    return years.sort((a, b) => b - a)
  }, [basePublications])

  const availableTopics = useMemo<PublicationTopic[]>(() => {
    return includeEarlierMl ? allTopics : hriTopics
  }, [includeEarlierMl])

  const availableTypes = useMemo<PublicationType[]>(() => {
    const presentIds = new Set(basePublications.map((p) => p.type))
    const ordered = publicationTypes.filter((t) => presentIds.has(t.id))
    const knownIds = new Set(publicationTypes.map((t) => t.id))
    const extras: PublicationType[] = Array.from(presentIds)
      .filter((id) => !knownIds.has(id))
      .map((id) => ({ id, label: id, shortLabel: id }))
    return [...ordered, ...extras]
  }, [basePublications])

  const selectedTopic: PublicationTopic | 'All' =
    rawTopic !== 'All' && availableTopics.includes(rawTopic) ? rawTopic : 'All'

  const selectedType = useMemo(() => {
    const raw = searchParams.get('type')
    if (!raw) return 'All'
    const lower = raw.trim().toLowerCase()
    const match = availableTypes.find((t) => t.id.toLowerCase() === lower)
    return match ? match.id : 'All'
  }, [searchParams, availableTypes])

  const selectedYear: number | 'All' =
    rawYear !== 'All' && availableYears.includes(rawYear) ? rawYear : 'All'

  function updateFilters(updates: {
    topic?: PublicationTopic | 'All'
    type?: string
    year?: number | 'All'
    ml?: boolean
  }) {
    const next = new URLSearchParams(searchParams)
    if (updates.topic !== undefined) {
      if (updates.topic === 'All') next.delete('topic')
      else next.set('topic', updates.topic)
    }
    if (updates.type !== undefined) {
      if (updates.type === 'All') next.delete('type')
      else next.set('type', updates.type)
    }
    if (updates.year !== undefined) {
      if (updates.year === 'All') next.delete('year')
      else next.set('year', String(updates.year))
    }
    if (updates.ml !== undefined) {
      if (updates.ml) next.set('ml', '1')
      else next.delete('ml')
    }
    setSearchParams(next, { replace: true })
  }

  function setSelectedTopic(topic: PublicationTopic | 'All') {
    updateFilters({ topic })
  }

  function setSelectedType(type: string) {
    updateFilters({ type })
  }

  function setSelectedYear(year: number | 'All') {
    updateFilters({ year })
  }

  function handleResetFilters() {
    updateFilters({ topic: 'All', type: 'All', year: 'All' })
  }

  const filteredPublications = useMemo(() => {
    return basePublications.filter((pub) => {
      if (selectedTopic !== 'All' && !pub.topics.includes(selectedTopic)) {
        return false
      }
      if (selectedType !== 'All' && pub.type !== selectedType) {
        return false
      }
      if (selectedYear !== 'All' && pub.year !== selectedYear) {
        return false
      }
      return true
    })
  }, [basePublications, selectedTopic, selectedType, selectedYear])

  const groupedSections = useMemo(() => {
    const byType = new Map<string, Publication[]>()
    for (const pub of filteredPublications) {
      const list = byType.get(pub.type)
      if (list) {
        list.push(pub)
      } else {
        byType.set(pub.type, [pub])
      }
    }

    const sections: { id: string; label: string; items: Publication[] }[] = []
    const handled = new Set<string>()

    for (const typeDef of publicationTypes) {
      const items = byType.get(typeDef.id)
      if (items && items.length > 0) {
        sections.push({
          id: typeDef.id,
          label: typeDef.label,
          items: [...items].sort((a, b) => b.year - a.year),
        })
        handled.add(typeDef.id)
      }
    }

    for (const [id, items] of byType.entries()) {
      if (!handled.has(id) && items.length > 0) {
        sections.push({
          id,
          label: id,
          items: [...items].sort((a, b) => b.year - a.year),
        })
      }
    }

    return sections
  }, [filteredPublications])

  function handleToggleEarlierMl() {
    const nextMl = !includeEarlierMl
    updateFilters({
      ml: nextMl,
      topic: !nextMl && selectedTopic === 'Machine Learning' ? 'All' : undefined,
      year: 'All',
    })
  }

  return (
    <Layout>
      <SubpageHeader
        title="Publications & Paper Sites"
        subtitle="Peer-reviewed papers, workshops, companion paper websites, and my PhD dissertation."
      />

      <p className="mb-8 text-sm leading-relaxed text-neutral-600">
        For the values and questions connecting this work, see my{' '}
        <Link to="/research" className="prose-link">
          research philosophy
        </Link>
        .
      </p>

      {/* Filters */}
      <div className="space-y-3 mb-8">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter publications by topic"
        >
          {(['All', ...availableTopics] as const).map((topic) => {
            const active = selectedTopic === topic
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedTopic(topic)}
                className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                  active
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 border border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
                }`}
              >
                {topic}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <label htmlFor="pub-type-filter" className="font-mono">
                Type
              </label>
              <select
                id="pub-type-filter"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="border border-neutral-200 rounded px-2 py-1 text-xs text-neutral-800 bg-white hover:border-neutral-400"
              >
                <option value="All">All types</option>
                {availableTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.shortLabel || type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="pub-year-filter" className="font-mono">
                Year
              </label>
              <select
                id="pub-year-filter"
                value={selectedYear}
                onChange={(e) =>
                  setSelectedYear(
                    e.target.value === 'All' ? 'All' : Number(e.target.value)
                  )
                }
                className="border border-neutral-200 rounded px-2 py-1 text-xs text-neutral-800 bg-white hover:border-neutral-400"
              >
                <option value="All">All years</option>
                {availableYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-neutral-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeEarlierMl}
              onChange={handleToggleEarlierMl}
              className="accent-neutral-950 rounded cursor-pointer"
            />
            <span>Include earlier ML &amp; biomedical papers ({mlCount})</span>
          </label>
        </div>
      </div>

      <p className="text-xs font-mono text-neutral-400 mb-6">
        Showing {filteredPublications.length}{' '}
        {filteredPublications.length === 1 ? 'entry' : 'entries'} across{' '}
        {groupedSections.length}{' '}
        {groupedSections.length === 1 ? 'section' : 'sections'}
      </p>

      {groupedSections.length === 0 ? (
        <div
          role="status"
          className="py-10 border-t border-b border-neutral-200 text-sm text-neutral-500"
        >
          No publications match the current filter.{' '}
          <button
            type="button"
            onClick={handleResetFilters}
            className="prose-link cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {groupedSections.map((section) => (
            <section key={section.id} aria-label={section.label}>
              <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3 flex items-baseline justify-between gap-4">
                <span>{section.label}</span>
                <span className="text-neutral-400">{section.items.length}</span>
              </h2>
              <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                {section.items.map((pub) => (
                  <PublicationRow key={pub.id} pub={pub} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </Layout>
  )
}

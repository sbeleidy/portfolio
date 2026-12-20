import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'
import { profile } from '../data/profile'
import { talks, type TalkKind } from '../data/talks'

export function TalksPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const visibleTalks = useMemo(
    () => talks.filter((item) => !item.hidden),
    []
  )

  const availableKinds = useMemo<TalkKind[]>(() => {
    const seen = new Set<TalkKind>()
    for (const talk of visibleTalks) {
      seen.add(talk.kind)
    }
    return Array.from(seen)
  }, [visibleTalks])

  const selectedKind = useMemo<TalkKind | 'All'>(() => {
    const raw = searchParams.get('kind')
    if (!raw) return 'All'
    const lower = raw.trim().toLowerCase()
    return availableKinds.find((k) => k.toLowerCase() === lower) ?? 'All'
  }, [searchParams, availableKinds])

  function setSelectedKind(kind: TalkKind | 'All') {
    const next = new URLSearchParams(searchParams)
    if (kind === 'All') {
      next.delete('kind')
    } else {
      next.set('kind', kind)
    }
    setSearchParams(next, { replace: true })
  }

  const filteredTalks = useMemo(() => {
    if (selectedKind === 'All') return visibleTalks
    return visibleTalks.filter((talk) => talk.kind === selectedKind)
  }, [visibleTalks, selectedKind])

  return (
    <Layout>
      <SubpageHeader
        title="Talks"
        subtitle="Invited talks, contributed presentations, panels, tutorials, and guest lectures."
      />

      <p className="mb-8 text-sm leading-relaxed text-neutral-600">
        Interested in having me speak, run a workshop, or join a panel?{' '}
        <a
          href={profile.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="prose-link"
        >
          Book time with me ↗
        </a>
        .
      </p>

      {availableKinds.length > 1 && (
        <div
          className="flex flex-wrap items-center gap-1.5 mb-6"
          role="group"
          aria-label="Filter talks by type"
        >
          {(['All', ...availableKinds] as const).map((kind) => {
            const active = selectedKind === kind
            return (
              <button
                key={kind}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedKind(kind)}
                className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                  active
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 border border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
                }`}
              >
                {kind}
              </button>
            )
          })}
        </div>
      )}

      {filteredTalks.length === 0 ? (
        <div
          role="status"
          className="py-10 border-t border-b border-neutral-200 text-sm text-neutral-500"
        >
          No talks listed yet.
        </div>
      ) : (
        <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {filteredTalks.map((talk) => (
            <li key={talk.id} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-xs font-mono text-neutral-500">
                  {talk.kind}
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  {talk.date}
                </span>
              </div>

              <h2 className="mt-1 text-base font-medium leading-snug text-neutral-950">
                {talk.title}
              </h2>

              <p className="mt-1 text-sm text-neutral-700">
                {talk.event}
                {talk.location && (
                  <span className="text-neutral-400"> · {talk.location}</span>
                )}
              </p>

              {talk.summary && (
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {talk.summary}
                </p>
              )}

              {(talk.links.slides || talk.links.video || talk.links.event) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  {talk.links.slides && (
                    <a
                      href={talk.links.slides}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prose-link"
                    >
                      Slides ↗
                    </a>
                  )}
                  {talk.links.video && (
                    <a
                      href={talk.links.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prose-link"
                    >
                      Video ↗
                    </a>
                  )}
                  {talk.links.event && (
                    <a
                      href={talk.links.event}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prose-link"
                    >
                      Event ↗
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </Layout>
  )
}

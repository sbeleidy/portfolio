import { useEffect, useMemo, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'
import { CheckIcon, CopyIcon } from '../components/Icons'
import { profile } from '../data/profile'
import { speakerKit } from '../data/speakerKit'
import { talks, type TalkKind } from '../data/talks'
import { copyTextToClipboard } from '../utils/clipboard'

function countWords(text: string): number {
  const trimmed = text.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
}

export function TalksPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { hash } = useLocation()
  const [showKit, setShowKit] = useState(false)
  const [copiedBio, setCopiedBio] = useState<'short' | 'long' | null>(null)

  useEffect(() => {
    if (hash === '#speaker-kit') {
      setShowKit(true)
    }
  }, [hash])

  const hasSpeakerKit = Boolean(
    speakerKit.shortBio.trim() ||
      speakerKit.longBio.trim() ||
      speakerKit.headshot
  )

  async function handleCopyBio(which: 'short' | 'long', text: string) {
    const ok = await copyTextToClipboard(text)
    if (ok) {
      setCopiedBio(which)
      window.setTimeout(
        () => setCopiedBio((prev) => (prev === which ? null : prev)),
        1800
      )
    }
  }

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

      <div id="speaker-kit" className="mb-8">
        <p className="text-sm leading-relaxed text-neutral-600">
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
          {hasSpeakerKit && (
            <>
              {' '}
              <button
                type="button"
                aria-expanded={showKit}
                aria-controls="speaker-kit-panel"
                onClick={() => setShowKit((v) => !v)}
                className="text-neutral-500 hover:text-neutral-950 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition-colors cursor-pointer"
              >
                {showKit
                  ? 'Hide speaker bio & headshot'
                  : 'Speaker bio & headshot'}
              </button>
            </>
          )}
        </p>

        {showKit && hasSpeakerKit && (
          <div
            id="speaker-kit-panel"
            className="mt-4 p-4 sm:p-5 bg-neutral-50 border border-neutral-200 rounded space-y-5"
          >
            {speakerKit.shortBio.trim() && (
              <div>
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="text-xs font-mono text-neutral-500">
                    Short bio · {countWords(speakerKit.shortBio)} words
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyBio('short', speakerKit.shortBio)}
                    className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
                  >
                    {copiedBio === 'short' ? <CheckIcon /> : <CopyIcon />}
                    <span>{copiedBio === 'short' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-neutral-700 whitespace-pre-line">
                  {speakerKit.shortBio}
                </p>
              </div>
            )}

            {speakerKit.longBio.trim() && (
              <div className="pt-4 border-t border-neutral-200">
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="text-xs font-mono text-neutral-500">
                    Full bio · {countWords(speakerKit.longBio)} words
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyBio('long', speakerKit.longBio)}
                    className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
                  >
                    {copiedBio === 'long' ? <CheckIcon /> : <CopyIcon />}
                    <span>{copiedBio === 'long' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-neutral-700 whitespace-pre-line">
                  {speakerKit.longBio}
                </p>
              </div>
            )}

            {speakerKit.headshot && (
              <div className="pt-4 border-t border-neutral-200 flex items-center gap-4">
                <img
                  src={speakerKit.headshot}
                  alt={profile.name}
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="w-14 h-14 rounded-full object-cover shrink-0 border border-neutral-200"
                />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-neutral-500">
                    High-resolution headshot
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <a
                      href={speakerKit.headshot}
                      download={speakerKit.headshotFilename}
                      className="prose-link"
                    >
                      Download JPG ↓
                    </a>
                    <a
                      href={speakerKit.headshot}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-500 hover:text-neutral-950 transition-colors"
                    >
                      Open full image ↗
                    </a>
                  </div>
                  {speakerKit.headshotCredit && (
                    <p className="mt-1 text-xs text-neutral-500">
                      {speakerKit.headshotCredit}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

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

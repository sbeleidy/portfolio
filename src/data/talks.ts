export type TalkKind =
  | 'Invited'
  | 'Contributed'
  | 'Keynote'
  | 'Panel'
  | 'Guest Lecture'
  | 'Tutorial'
  | 'Other'

export interface TalkLinks {
  slides?: string
  video?: string
  event?: string
}

export interface TalkItem {
  id: string
  title: string
  kind: TalkKind
  event: string
  location?: string
  date: string
  summary?: string
  hidden?: boolean
  links: TalkLinks
  order?: number
}

const modules = import.meta.glob<{ default: TalkItem }>(
  '../content/talks/*.json',
  { eager: true }
)

const rawTalks = Object.values(modules)
  .map((mod) => mod.default)
  .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))

export const talks: TalkItem[] = rawTalks.map((talk, idx) => ({
  ...talk,
  id: talk.id || `talk-${idx}`,
  kind: talk.kind || 'Invited',
  links: talk.links ?? {},
}))

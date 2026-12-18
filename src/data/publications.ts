export type PublicationCategory = 'hri' | 'ml'

export type PublicationTopic =
  | 'Teleoperation & Care Wizards'
  | 'Expressive Faces'
  | 'Humanoid Adoption'
  | 'End-User Authoring'
  | 'Dialogue & Norms'
  | 'Machine Learning'

export interface PublicationType {
  id: string
  label: string
  shortLabel?: string
  order?: number
}

export interface PublicationLinks {
  paperSite?: string
  studyPage?: string
  pdf?: string
  doi?: string
  video?: string
  blog?: string
  code?: string
}

export interface Publication {
  id: string
  title: string
  type: string
  authors: string[]
  venue: string
  venueShort: string
  year: number
  category: PublicationCategory
  topics: PublicationTopic[]
  abstract?: string
  links: PublicationLinks
  bibtex: string
  order?: number
}

export const hriTopics: PublicationTopic[] = [
  'Teleoperation & Care Wizards',
  'Expressive Faces',
  'Humanoid Adoption',
  'End-User Authoring',
  'Dialogue & Norms',
]

function loadJsonFolder<T extends { order?: number }>(
  modules: Record<string, { default: T }>
): T[] {
  return Object.entries(modules)
    .map(([, mod]) => mod.default)
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
}

const rawTypes = loadJsonFolder<PublicationType>(
  import.meta.glob('../content/publication-types/*.json', { eager: true })
)

const rawPublications = loadJsonFolder<Publication>(
  import.meta.glob('../content/publications/*.json', { eager: true })
)

export const publicationTypes: PublicationType[] = rawTypes.map((t) => ({
  ...t,
  shortLabel: t.shortLabel || t.label,
}))

export const publications: Publication[] = rawPublications.map((pub, idx) => ({
  ...pub,
  id: pub.id || `pub-${idx}`,
  type: pub.type || 'full-paper',
  authors: pub.authors ?? [],
  topics: pub.topics ?? [],
  links: pub.links ?? {},
  bibtex: pub.bibtex ?? '',
}))

/**
 * Formats the short venue badge as `venueShort'YY` (e.g. `DIS'26`, `CSCW'23`).
 */
export function formatVenueBadge(venueShort: string, year: number): string {
  const shortYear = String(year).slice(-2)
  const cleanVenue = venueShort.trim()
  return cleanVenue ? `${cleanVenue}'${shortYear}` : String(year)
}

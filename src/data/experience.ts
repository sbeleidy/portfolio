import { profile, type LanguageItem } from './profile'

export type ExperienceLens =
  | 'Leadership'
  | 'Research'
  | 'Engineering'
  | 'Teaching'
  | 'Consulting'

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  organizationUrl?: string
  period: string
  location?: string
  lenses: ExperienceLens[]
  summary: string
  highlights: string[]
  links?: { label: string; href: string }[]
  hidden?: boolean
  order?: number
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  note?: string
  link?: { label?: string; href?: string }
  order?: number
}

export const experienceLenses: ExperienceLens[] = [
  'Leadership',
  'Research',
  'Engineering',
  'Teaching',
  'Consulting',
]

function loadJsonFolder<T extends { order?: number }>(
  modules: Record<string, { default: T }>
): T[] {
  return Object.entries(modules)
    .map(([, mod]) => mod.default)
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
}

const rawExperiences = loadJsonFolder<ExperienceItem>(
  import.meta.glob('../content/experience/*.json', { eager: true })
)

const rawEducation = loadJsonFolder<EducationItem>(
  import.meta.glob('../content/education/*.json', { eager: true })
)

export const experiences: ExperienceItem[] = rawExperiences.map((item, idx) => ({
  ...item,
  id: item.id || `role-${idx}`,
  lenses: item.lenses ?? [],
  highlights: item.highlights ?? [],
  links: (item.links ?? []).filter((l) => l.label && l.href),
}))

export const education: EducationItem[] = rawEducation.map((item) => ({
  ...item,
  link:
    item.link?.label && item.link?.href
      ? { label: item.link.label, href: item.link.href }
      : undefined,
}))

export const languages: LanguageItem[] = profile.languages

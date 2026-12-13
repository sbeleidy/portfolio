export type ProjectSection = 'work' | 'fun'

export interface ProjectItem {
  id: string
  name: string
  role: string
  section: ProjectSection
  description: string
  tags: string[]
  links: { label: string; href: string }[]
  order?: number
}

const modules = import.meta.glob<{ default: ProjectItem }>(
  '../content/projects/*.json',
  { eager: true }
)

const rawProjects = Object.values(modules)
  .map((mod) => mod.default)
  .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))

export const projects: ProjectItem[] = rawProjects.map((project, idx) => ({
  ...project,
  id: project.id || `project-${idx}`,
  tags: project.tags ?? [],
  links: (project.links ?? []).filter((l) => l.label && l.href),
}))

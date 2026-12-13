import researchData from '../content/research.json'

export interface ResearchPrinciple {
  id: string
  title: string
  lead: string
  body: string[]
}

export interface ResearchDirection {
  label: string
  description: string
}

export interface ResearchPhilosophyData {
  title: string
  subtitle: string
  intro: string[]
  principles: ResearchPrinciple[]
  dissertation: {
    title: string
    venue: string
    summary: string
    href: string
  }
  currentDirections: ResearchDirection[]
}

const raw = researchData as ResearchPhilosophyData

export const researchPhilosophy: ResearchPhilosophyData = {
  ...raw,
  intro: raw.intro ?? [],
  principles: (raw.principles ?? []).map((p, idx) => ({
    ...p,
    id: p.id || `principle-${idx}`,
    body: p.body ?? [],
  })),
  currentDirections: raw.currentDirections ?? [],
}

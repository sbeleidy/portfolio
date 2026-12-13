import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'
import { researchPhilosophy } from '../data/research'

export function ResearchPage() {
  return (
    <Layout>
      <SubpageHeader
        title={researchPhilosophy.title}
        subtitle={researchPhilosophy.subtitle}
      />

      <div className="space-y-5 text-base leading-7 text-neutral-800">
        {researchPhilosophy.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section aria-label="Core principles" className="mt-12 space-y-10">
        {researchPhilosophy.principles.map((principle) => (
          <article
            key={principle.id}
            className="pt-8 border-t border-neutral-200"
          >
            <h2 className="text-lg font-medium tracking-tight text-neutral-950">
              {principle.title}
            </h2>
            <p className="mt-1.5 text-sm font-mono text-neutral-500">
              {principle.lead}
            </p>
            <div className="mt-4 space-y-4 text-base leading-7 text-neutral-800">
              {principle.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section
        aria-label="PhD Dissertation"
        className="mt-12 pt-8 border-t border-neutral-200"
      >
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          PhD Dissertation
        </h2>
        <h3 className="text-base font-medium leading-snug text-neutral-950">
          {researchPhilosophy.dissertation.title}
        </h3>
        <p className="mt-1 text-xs font-mono text-neutral-500">
          {researchPhilosophy.dissertation.venue}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-700">
          {researchPhilosophy.dissertation.summary}
        </p>
        <p className="mt-3 text-sm">
          <a
            href={researchPhilosophy.dissertation.href}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            Read dissertation record ↗
          </a>
        </p>
      </section>

      <section
        aria-label="Current research directions"
        className="mt-12 pt-8 border-t border-neutral-200"
      >
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-4">
          Current Directions
        </h2>
        <ul className="space-y-4 text-sm leading-relaxed text-neutral-700">
          {researchPhilosophy.currentDirections.map((direction) => (
            <li key={direction.label}>
              <strong className="font-medium text-neutral-950">
                {direction.label}:
              </strong>{' '}
              {direction.description}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-base text-neutral-800">
          For the full list of papers, companion paper websites, videos, and
          citations, see{' '}
          <Link to="/publications" className="prose-link font-medium">
            Publications →
          </Link>
        </p>
      </section>
    </Layout>
  )
}

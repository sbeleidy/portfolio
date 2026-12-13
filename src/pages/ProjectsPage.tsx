import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'
import { projects, type ProjectItem } from '../data/projects'

function ProjectList({ items }: { items: ProjectItem[] }) {
  return (
    <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
      {items.map((project) => (
        <li key={project.id} className="py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <div>
              <h3 className="text-base font-medium text-neutral-950">
                {project.name}
              </h3>
              <p className="text-xs font-mono text-neutral-500 mt-0.5">
                {project.role}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-mono text-neutral-400">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
            {project.description}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {project.links.map((link) => (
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
        </li>
      ))}
    </ul>
  )
}

export function ProjectsPage() {
  const workProjects = projects.filter((p) => p.section === 'work')
  const funProjects = projects.filter((p) => p.section === 'fun')

  return (
    <Layout>
      <SubpageHeader
        title="Projects"
        subtitle="Open-source social robotics platforms, developer tools, and side experiments."
      />

      <section aria-label="Work and open source projects">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          Work &amp; Open Source
        </h2>
        <ProjectList items={workProjects} />
      </section>

      <section aria-label="Just for fun projects" className="mt-12">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
          Just for Fun
        </h2>
        <ProjectList items={funProjects} />
      </section>
    </Layout>
  )
}

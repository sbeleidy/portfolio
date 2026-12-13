import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { SubpageHeader } from '../components/SubpageHeader'

export function NotFoundPage() {
  return (
    <Layout>
      <SubpageHeader
        title="Page not found"
        subtitle="The page you’re looking for doesn’t exist or has moved."
      />
      <p className="text-base leading-7 text-neutral-700">
        You can head back to the{' '}
        <Link to="/" className="prose-link">
          home page
        </Link>
        , or jump straight to{' '}
        <Link to="/cv" className="prose-link">
          CV
        </Link>
        ,{' '}
        <Link to="/research" className="prose-link">
          research
        </Link>
        ,{' '}
        <Link to="/publications" className="prose-link">
          publications
        </Link>
        , or{' '}
        <Link to="/projects" className="prose-link">
          projects
        </Link>
        .
      </p>
    </Layout>
  )
}

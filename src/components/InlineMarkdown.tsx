import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const TOKEN_RE = /\[([^\]]+)\]\(([^)]+)\)|\*([^*]+)\*/g

/**
 * Safely renders inline markdown links ([label](url)) and italics (*text*)
 * without using dangerouslySetInnerHTML. Internal paths starting with `/`
 * render as React Router <Link> elements; external links open in a new tab.
 */
export function InlineMarkdown({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  TOKEN_RE.lastIndex = 0
  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    const [, linkLabel, linkHref, italicText] = match
    if (linkLabel && linkHref) {
      if (linkHref.startsWith('/')) {
        nodes.push(
          <Link key={match.index} to={linkHref} className="prose-link">
            {linkLabel}
          </Link>
        )
      } else {
        nodes.push(
          <a
            key={match.index}
            href={linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            {linkLabel}
          </a>
        )
      }
    } else if (italicText) {
      nodes.push(<em key={match.index}>{italicText}</em>)
    }

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return <>{nodes}</>
}

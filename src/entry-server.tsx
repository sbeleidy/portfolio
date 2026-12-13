import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { App, getMetaForPath } from './App'

const basename = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') || '/'

export function render(url: string) {
  const location =
    basename === '/'
      ? url
      : url === '/'
        ? `${basename}/`
        : `${basename}${url}`

  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={basename} location={location}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
  const meta = getMetaForPath(url)
  return { html, ...meta }
}

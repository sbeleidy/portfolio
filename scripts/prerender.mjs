import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js')

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const { render } = await import(pathToFileURL(ssrEntry).href)

const routes = [
  { url: '/', outFile: 'index.html' },
  { url: '/cv', outFile: 'cv/index.html' },
  { url: '/research', outFile: 'research/index.html' },
  { url: '/publications', outFile: 'publications/index.html' },
  { url: '/talks', outFile: 'talks/index.html' },
  { url: '/projects', outFile: 'projects/index.html' },
  { url: '/404', outFile: '404.html' },
]

function escapeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

const siteUrl = 'https://saad.phd'

function canonicalForRoute(routeUrl) {
  return routeUrl === '/' ? `${siteUrl}/` : `${siteUrl}${routeUrl}`
}

for (const route of routes) {
  const { html, title, description } = render(route.url)
  const safeTitle = escapeHtmlAttr(title)
  const safeDescription = escapeHtmlAttr(description)
  const isNotFound = route.url === '/404'
  const canonicalUrl = canonicalForRoute(isNotFound ? '/' : route.url)
  const robotsTag = isNotFound
    ? '<meta name="robots" content="noindex" />'
    : ''

  const page = template
    .replace(/<!--app-title-->[\s\S]*?<!--\/app-title-->/, safeTitle)
    .replace(
      /<!--app-description-->[\s\S]*?<!--\/app-description-->/,
      safeDescription
    )
    .replace('<!--robots-meta-->', robotsTag)
    .replace(/<!--canonical-url-->[\s\S]*?<!--\/canonical-url-->/, canonicalUrl)
    .replace(/<!--og-url-->[\s\S]*?<!--\/og-url-->/, canonicalUrl)
    .replace(/<!--og-title-->[\s\S]*?<!--\/og-title-->/, safeTitle)
    .replace(
      /<!--og-description-->[\s\S]*?<!--\/og-description-->/,
      safeDescription
    )
    .replace(/<!--twitter-title-->[\s\S]*?<!--\/twitter-title-->/, safeTitle)
    .replace(
      /<!--twitter-description-->[\s\S]*?<!--\/twitter-description-->/,
      safeDescription
    )
    .replace('<!--app-html-->', html)

  const targetPath = path.join(distDir, route.outFile)
  fs.mkdirSync(path.dirname(targetPath), { recursive: true })
  fs.writeFileSync(targetPath, page, 'utf-8')
  console.log(`Pre-rendered ${route.url} -> dist/${route.outFile}`)
}

// Optional override for testing Sveltia CMS against a non-main branch:
// `CMS_BRANCH=my-branch npm run build`
const cmsBranch = process.env.CMS_BRANCH
if (cmsBranch && cmsBranch !== 'main') {
  const cmsConfigPath = path.join(distDir, 'admin', 'config.yml')
  if (fs.existsSync(cmsConfigPath)) {
    const rawConfig = fs.readFileSync(cmsConfigPath, 'utf-8')
    const updatedConfig = rawConfig.replace(
      /^(\s*branch:\s*).*$/m,
      `$1${cmsBranch}`
    )
    fs.writeFileSync(cmsConfigPath, updatedConfig, 'utf-8')
    console.log(`Configured Sveltia CMS branch -> ${cmsBranch}`)
  }
}

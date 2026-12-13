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

for (const route of routes) {
  const { html, title, description } = render(route.url)
  const safeTitle = escapeHtmlAttr(title)
  const safeDescription = escapeHtmlAttr(description)

  const page = template
    .replace(
      /<!--app-title-->[\s\S]*?<!--\/app-title-->/,
      safeTitle
    )
    .replace(
      /<!--app-description-->[\s\S]*?<!--\/app-description-->/,
      safeDescription
    )
    .replace(/<!--og-title-->[\s\S]*?<!--\/og-title-->/, safeTitle)
    .replace(
      /<!--og-description-->[\s\S]*?<!--\/og-description-->/,
      safeDescription
    )
    .replace('<!--app-html-->', html)

  const targetPath = path.join(distDir, route.outFile)
  fs.mkdirSync(path.dirname(targetPath), { recursive: true })
  fs.writeFileSync(targetPath, page, 'utf-8')
  console.log(`Pre-rendered ${route.url} -> dist/${route.outFile}`)
}

// On Netlify Deploy Previews or Branch Deploys (or when CMS_BRANCH is set),
// point Sveltia CMS at the preview's Git branch instead of `main` so testing
// /admin/ on a PR reads from and commits to that PR branch safely.
const previewBranch =
  process.env.CMS_BRANCH ||
  (process.env.CONTEXT &&
  process.env.CONTEXT !== 'production' &&
  process.env.HEAD
    ? process.env.HEAD
    : '')

if (previewBranch && previewBranch !== 'main') {
  const cmsConfigPath = path.join(distDir, 'admin', 'config.yml')
  if (fs.existsSync(cmsConfigPath)) {
    const rawConfig = fs.readFileSync(cmsConfigPath, 'utf-8')
    const updatedConfig = rawConfig.replace(
      /^(\s*branch:\s*).*$/m,
      `$1${previewBranch}`
    )
    fs.writeFileSync(cmsConfigPath, updatedConfig, 'utf-8')
    console.log(`Configured Sveltia CMS branch -> ${previewBranch}`)
  }
}

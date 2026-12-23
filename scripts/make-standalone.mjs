import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const distHtmlPath = path.join(distDir, 'index.html')
const rootHtmlPath = path.join(rootDir, 'index.html')

const html = fs.readFileSync(distHtmlPath, 'utf8')
const assetsDir = path.join(distDir, 'assets')
const assetFiles = fs.readdirSync(assetsDir)
const cssFile = assetFiles.find((f) => f.endsWith('.css'))
const jsFile = assetFiles.find((f) => f.endsWith('.js'))

if (cssFile && jsFile) {
  const css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8')
  const rawJs = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8').replace(/<\/script/gi, '<\\/script')

  const baseCleaned = html
    .replace(/<script[^>]*src="[^"]+"[^>]*><\/script>/g, '')
    .replace(/<link[^>]*rel="stylesheet"[^>]*href="[^"]+"[^>]*>/g, '')

  // 1. dist/index.html & root index.html — ready to open directly by double-clicking or via GitHub Pages
  const distInlined = baseCleaned
    .replace(/<\/head>/, () => `    <style>${css}</style>\n  </head>`)
    .replace(/<\/body>/, () => `    <script>${rawJs}</script>\n  </body>`)
  fs.writeFileSync(distHtmlPath, distInlined, 'utf8')
  fs.writeFileSync(rootHtmlPath, distInlined, 'utf8')

  // Sync root assets/ folder cleanly with dist/assets/
  const rootAssetsDir = path.join(rootDir, 'assets')
  if (fs.existsSync(rootAssetsDir)) {
    fs.rmSync(rootAssetsDir, { recursive: true, force: true })
  }
  fs.cpSync(assetsDir, rootAssetsDir, { recursive: true })

  // Copy .nojekyll to dist/ if present
  const nojekyllSrc = path.join(rootDir, '.nojekyll')
  if (fs.existsSync(nojekyllSrc)) {
    fs.copyFileSync(nojekyllSrc, path.join(distDir, '.nojekyll'))
  }

  console.log(`Generated ready-to-open standalone HTML: ${rootHtmlPath} & ${distHtmlPath}`)
}

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const distHtmlPath = path.join(distDir, 'index.html')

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

  // 1. dist/index.html (for GitHub Pages & localhost:5630) — 100% identical inline structure to umbra.html
  const distInlined = baseCleaned
    .replace(/<\/head>/, () => `    <style>${css}</style>\n  </head>`)
    .replace(/<\/body>/, () => `    <script>${rawJs}</script>\n  </body>`)
  fs.writeFileSync(distHtmlPath, distInlined, 'utf8')

  // 2. ../umbra.html (for parent folder C:\Users\mczep\Desktop\strona\umbra.html)
  const parentJs = rawJs
    .replace(/"img\/([a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp))"/g, '"umbra/public/img/$1"')
    .replace(/'img\/([a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp))'/g, "'umbra/public/img/$1'")

  const parentStandalone = baseCleaned
    .replace(/<\/head>/, () => `    <style>${css}</style>\n  </head>`)
    .replace(/<\/body>/, () => `    <script>${parentJs}</script>\n  </body>`)

  const outStandalone = path.resolve(rootDir, '..', 'umbra.html')
  fs.writeFileSync(outStandalone, parentStandalone, 'utf8')
  console.log(`Generated identical single-file builds: ${distHtmlPath} & ${outStandalone}`)
}

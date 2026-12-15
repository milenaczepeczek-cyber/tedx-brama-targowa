import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const distHtmlPath = path.join(distDir, 'index.html')

let html = fs.readFileSync(distHtmlPath, 'utf8')

// 1. Make dist/index.html work directly over file:/// AND ensure stylesheet loads before script on GitHub Pages
let fileFriendlyHtml = html
  .replace(/<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
  .replace(/<script\s+type="module"\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
  .replace(/<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+)">/g, '<link rel="stylesheet" href="$1">')

const scriptMatch = fileFriendlyHtml.match(/<script\s+defer\s+src="[^"]+"><\/script>/)
const linkMatch = fileFriendlyHtml.match(/<link\s+rel="stylesheet"\s+href="[^"]+">/)
if (scriptMatch && linkMatch && fileFriendlyHtml.indexOf(scriptMatch[0]) < fileFriendlyHtml.indexOf(linkMatch[0])) {
  fileFriendlyHtml = fileFriendlyHtml
    .replace(scriptMatch[0], '')
    .replace(linkMatch[0], `${linkMatch[0]}\n    ${scriptMatch[0]}`)
}

fs.writeFileSync(distHtmlPath, fileFriendlyHtml, 'utf8')

// 2. Also emit ../umbra.html in the parent workspace folder as a self-contained single-file page
const assetsDir = path.join(distDir, 'assets')
const assetFiles = fs.readdirSync(assetsDir)
const cssFile = assetFiles.find((f) => f.endsWith('.css'))
const jsFile = assetFiles.find((f) => f.endsWith('.js'))

if (cssFile && jsFile) {
  const css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8')
  let js = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8')
  js = js
    .replace(/"img\/([a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp))"/g, '"umbra/public/img/$1"')
    .replace(/'img\/([a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp))'/g, "'umbra/public/img/$1'")
    .replace(/<\/script/gi, '<\\/script')

  let standalone = fileFriendlyHtml
    .replace(/<link\s+rel="stylesheet"\s+href="[^"]+">/, () => `<style>${css}</style>`)
    .replace(/<script\s+defer\s+src="[^"]+"><\/script>/, () => '')
    .replace(/<\/body>/, () => `<script>${js}</script>\n  </body>`)

  const outStandalone = path.resolve(rootDir, '..', 'umbra.html')
  fs.writeFileSync(outStandalone, standalone, 'utf8')
  console.log(`Generated standalone page: ${outStandalone}`)
}

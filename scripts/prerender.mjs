// Toma el HTML renderizado de React y lo inserta en dist/index.html
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const htmlPath = path.join(root, 'dist', 'index.html')
const serverEntry = path.join(root, 'dist-server', 'entry-server.js')

const { render } = await import(pathToFileURL(serverEntry).href)
const appHtml = render()

const template = readFileSync(htmlPath, 'utf-8')
const marker = '<main id="root"></main>'
if (!template.includes(marker)) {
  throw new Error('No se encontro <main id="root"></main> en dist/index.html')
}
writeFileSync(htmlPath, template.replace(marker, `<main id="root">${appHtml}</main>`))
rmSync(path.join(root, 'dist-server'), { recursive: true, force: true })
console.log(`Prerender OK: ${appHtml.length} caracteres de HTML insertados`)

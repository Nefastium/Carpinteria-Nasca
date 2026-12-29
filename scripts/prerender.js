// Después de compilar, escribe el contenido de la página dentro de dist/index.html
// para que los buscadores lo lean sin ejecutar JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const server = new URL('../dist-ssr/', import.meta.url)
const slot = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', server).href)
const html = await readFile(page, 'utf8')
if (!html.includes(slot)) throw new Error(`No se encontró ${slot} en dist/index.html`)

await writeFile(page, html.replace(slot, () => `<div id="root">${render()}</div>`))
await rm(server, { recursive: true })
console.log('Contenido escrito en dist/index.html')

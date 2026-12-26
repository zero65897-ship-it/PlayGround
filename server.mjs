import { createServer } from 'node:http'
import { readFileSync, statSync } from 'node:fs'
import { extname, resolve, join } from 'node:path'

const root = resolve(process.argv[2] || 'dist')
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' }
const server = createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const path = resolve(root, `.${pathname}`)
    if (path !== root && !path.startsWith(`${root}/`)) throw new Error('invalid path')
    const file = statSync(path).isDirectory() ? join(path, 'index.html') : path
    res.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' })
    res.end(readFileSync(file))
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
    res.end('Not found')
  }
})
server.listen(Number(process.env.PORT || 3000), '0.0.0.0', () => console.log(`Metro City is live at http://0.0.0.0:${process.env.PORT || 3000}`))

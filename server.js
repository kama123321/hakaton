import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { openStore, Problem } from './store.js'

const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css',
  '.txt':'text/plain; charset=utf-8', '.woff2':'font/woff2', '.webp':'image/webp', '.svg':'image/svg+xml' }

async function json(req) {
  if (req.headers['content-type'] !== 'application/json') throw new Problem('Нужны данные JSON.')
  let body = ''
  req.setEncoding('utf8')
  for await (const chunk of req) {
    body += chunk
    if (body.length > 4096) throw new Problem('Слишком много данных.',413)
  }
  try { return JSON.parse(body) } catch { throw new Problem('Проверьте данные.') }
}

export function application(filename) {
  const store = openStore(filename)
  const server = createServer(async (req,res) => {
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Content-Security-Policy',"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; object-src 'none'")
    res.setHeader('Cache-Control','no-store')
    const send = (data,status=200) => {
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'})
      res.end(JSON.stringify(data))
    }
    try {
      if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host)) throw new Problem('Доступ только с localhost.',403)
      const path = req.url.split('?')[0]
      if (path.startsWith('/api/')) {
        let owner = req.headers.cookie?.match(/(?:^|; *)kr=([a-f0-9-]{36})(?:;|$)/)?.[1]
        if (!owner) {
          if (req.method !== 'GET') throw new Problem('Разрешите cookie и обновите страницу.')
          owner = randomUUID()
          res.setHeader('Set-Cookie','kr='+owner+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=31536000')
        }
        if (path === '/api/state' && req.method === 'GET') return send(store.state(owner))
        if (req.method === 'POST') {
          const input = await json(req)
          if (path === '/api/book') return send({code:store.book(owner,input)})
          if (path === '/api/cancel' && typeof input?.code === 'string') {
            store.cancel(owner,input.code)
            return send({ok:true})
          }
        }
        throw new Problem('Запрос не найден.',404)
      }
      const file = path === '/' ? '/index.html' : path
      if (req.method !== 'GET' || !/^\/(?:[\w-]+\/)*[\w-]+\.\w+$/.test(file) || !mime[extname(file)])
        throw new Problem('Страница не найдена.',404)
      const content = await readFile(new URL('./public'+file,import.meta.url))
      res.writeHead(200,{'Content-Type':mime[extname(file)]})
      res.end(content)
    } catch (e) {
      if (e.code === 'ENOENT') return send({error:'Файл не найден.'},404)
      if (e instanceof Problem) return send({error:e.message},e.status)
      console.error(e)
      send({error:'Не удалось выполнить запрос. Повторите попытку.'},500)
    }
  })
  server.on('close',store.close)
  return server
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3030)
  application(new URL('./data/local.sqlite',import.meta.url)).listen(port,'127.0.0.1',
    () => console.log('Кавказ рядом — http://localhost:'+port))
}

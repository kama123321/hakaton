import { once } from 'node:events'
import { createServer } from 'vite'
import { application } from './server.js'

let api
let target = process.env.API_TARGET
if (!target) {
  api = application(new URL('./data/local.sqlite', import.meta.url))
  api.listen(0, '127.0.0.1')
  await once(api, 'listening')
  target = 'http://127.0.0.1:' + api.address().port
}

try {
  const vite = await createServer({
    server: {
      host: '127.0.0.1',
      port: Number(process.env.PORT || 5173),
      strictPort: true,
      fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/*.sqlite*'] },
      proxy: { '/api': { target, changeOrigin: true } }
    }
  })
  vite.httpServer.once('close', () => api?.close())
  await vite.listen()
  vite.printUrls()
} catch (error) {
  api?.close()
  throw error
}

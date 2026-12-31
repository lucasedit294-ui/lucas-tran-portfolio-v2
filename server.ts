import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import express from 'express'
import {
  handleLucasMiniRequest,
  type LucasMiniRequestBody,
} from './src/server/lucasMiniService.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = Number(process.env.PORT) || 3000
const IS_PROD = process.env.NODE_ENV === 'production'

async function createServer() {
  const app = express()
  app.use(express.json({ limit: '64kb' }))

  app.post('/api/lucas-mini', async (req, res) => {
    const result = await handleLucasMiniRequest(
      req.body as LucasMiniRequestBody,
      process.env.GEMINI_API_KEY
    )
    res.status(result.status).json(result.body)
  })

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite')
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    })
    app.use(vite.middlewares)
  } else {
    const distDir = path.resolve(__dirname, 'dist')
    app.use(express.static(distDir))
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html')
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile)
      } else {
        res.status(404).send('Build output not found. Run npm run build first.')
      }
    })
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Lucas Tran Portfolio] Server running at http://0.0.0.0:${PORT}`)
  })
}

createServer()

import process from 'node:process'
import {
  handleLucasMiniRequest,
  type LucasMiniRequestBody,
} from '../../src/server/lucasMiniService.ts'

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
}

const MAX_BODY_BYTES = 64 * 1024

/**
 * Netlify Function v2 endpoint for Lucas-mini AI Assistant.
 * Routed via netlify.toml from POST /api/lucas-mini -> /.netlify/functions/lucas-mini.
 * Requires GEMINI_API_KEY configured in Netlify Site > Environment variables.
 */
export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed. Use POST.' }), {
      status: 405,
      headers: JSON_HEADERS,
    })
  }

  let payload: LucasMiniRequestBody | null = null
  try {
    const rawBody = await req.text()
    if (rawBody.length > MAX_BODY_BYTES) {
      return new Response(JSON.stringify({ error: 'Request payload is too large.' }), {
        status: 413,
        headers: JSON_HEADERS,
      })
    }
    payload = rawBody ? (JSON.parse(rawBody) as LucasMiniRequestBody) : {}
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON request body.' }), {
      status: 400,
      headers: JSON_HEADERS,
    })
  }

  const result = await handleLucasMiniRequest(payload, process.env.GEMINI_API_KEY)
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: JSON_HEADERS,
  })
}

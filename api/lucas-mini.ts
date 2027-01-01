import process from 'node:process'
import {
  handleLucasMiniRequest,
  type LucasMiniRequestBody,
} from '../src/server/lucasMiniService.ts'

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
}

const MAX_BODY_BYTES = 64 * 1024

/**
 * Vercel Serverless Function endpoint for Lucas-mini AI Assistant.
 * Automatically mounted by Vercel at POST /api/lucas-mini.
 * Requires GEMINI_API_KEY configured in Vercel Project > Settings > Environment Variables.
 */
export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204 })
}

export async function GET(): Promise<Response> {
  return new Response(JSON.stringify({ error: 'Method not allowed. Use POST.' }), {
    status: 405,
    headers: JSON_HEADERS,
  })
}

export async function POST(request: Request): Promise<Response> {
  let payload: LucasMiniRequestBody | null = null
  try {
    const rawBody = await request.text()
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

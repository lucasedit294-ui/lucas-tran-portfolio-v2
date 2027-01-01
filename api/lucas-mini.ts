import process from 'node:process'
import {
  handleLucasMiniRequest,
  streamLucasMiniResponse,
  type LucasMiniRequestBody,
} from '../src/server/lucasMiniService.ts'

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
}

const SSE_HEADERS = {
  'Content-Type': 'text/event-stream; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  'X-Accel-Buffering': 'no',
}

const MAX_BODY_BYTES = 64 * 1024

/**
 * Vercel Serverless Function endpoint for Lucas-mini AI Assistant.
 * Automatically mounted by Vercel at POST /api/lucas-mini.
 * Supports low-latency SSE streaming (Accept: text/event-stream) and JSON fallback.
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

  const wantsStream = Boolean(request.headers.get('accept')?.includes('text/event-stream'))

  if (wantsStream) {
    const encoder = new TextEncoder()
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          await streamLucasMiniResponse(payload, process.env.GEMINI_API_KEY, (event) => {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`))
          })
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'Streaming error.'
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ type: 'error', error: msg })}\n\n`)
          )
        } finally {
          controller.close()
        }
      },
    })

    return new Response(stream, { status: 200, headers: SSE_HEADERS })
  }

  const result = await handleLucasMiniRequest(payload, process.env.GEMINI_API_KEY)
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: JSON_HEADERS,
  })
}

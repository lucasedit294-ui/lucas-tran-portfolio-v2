import test from 'node:test'
import assert from 'node:assert/strict'
import { GET, OPTIONS, POST } from '../../api/lucas-mini.ts'

test('Vercel /api/lucas-mini handles OPTIONS with 204 and GET with 405', async () => {
  const optRes = await OPTIONS()
  assert.equal(optRes.status, 204)

  const getRes = await GET()
  assert.equal(getRes.status, 405)
  const getBody = (await getRes.json()) as { error?: string }
  assert.match(getBody.error ?? '', /Method not allowed/i)
})

test('Vercel /api/lucas-mini rejects malformed JSON, empty message, and oversized payloads', async () => {
  const badJsonRes = await POST(
    new Request('https://example.vercel.app/api/lucas-mini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    })
  )
  assert.equal(badJsonRes.status, 400)

  const emptyRes = await POST(
    new Request('https://example.vercel.app/api/lucas-mini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '   ', lang: 'vi' }),
    })
  )
  assert.equal(emptyRes.status, 400)

  const hugeRes = await POST(
    new Request('https://example.vercel.app/api/lucas-mini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: 'a'.repeat(70 * 1024),
    })
  )
  assert.equal(hugeRes.status, 413)
})

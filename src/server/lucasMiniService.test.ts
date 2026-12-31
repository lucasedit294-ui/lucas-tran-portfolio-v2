import test from 'node:test'
import assert from 'node:assert/strict'
import {
  handleLucasMiniRequest,
  LUCAS_MINI_MAX_MESSAGE_LENGTH,
  LUCAS_MINI_MODEL,
} from './lucasMiniService.ts'

test('handleLucasMiniRequest rejects empty or oversized messages with 400', async () => {
  const emptyRes = await handleLucasMiniRequest({ message: '   ', lang: 'vi' }, 'fake-key')
  assert.equal(emptyRes.status, 400)
  assert.ok('error' in emptyRes.body)

  const longRes = await handleLucasMiniRequest(
    { message: 'a'.repeat(LUCAS_MINI_MAX_MESSAGE_LENGTH + 1), lang: 'en' },
    'fake-key'
  )
  assert.equal(longRes.status, 400)
  assert.ok('error' in longRes.body)
})

test('handleLucasMiniRequest returns 503 when GEMINI_API_KEY is missing', async () => {
  const res = await handleLucasMiniRequest({ message: 'Xin chào', lang: 'vi' }, '')
  assert.equal(res.status, 503)
  assert.ok('error' in res.body && res.body.error.includes('GEMINI_API_KEY'))
})

test('handleLucasMiniRequest sends grounded prompt to Interactions API and returns trimmed reply', async () => {
  let capturedModel = ''
  let capturedInput = ''
  let capturedSystem = ''
  let capturedStore: boolean | undefined

  const res = await handleLucasMiniRequest(
    {
      message: 'Ai là DOP trong team?',
      lang: 'vi',
      history: [{ role: 'user', text: 'Chào Lucas-mini' }],
    },
    'test-key',
    async (params) => {
      capturedModel = params.model
      capturedInput = params.input
      capturedSystem = params.system_instruction
      capturedStore = params.store
      return { output_text: '  DOP trong LUCASTEAM là Phillip Ng.  ' }
    }
  )

  assert.equal(res.status, 200)
  assert.deepEqual(res.body, { reply: 'DOP trong LUCASTEAM là Phillip Ng.' })
  assert.equal(capturedModel, LUCAS_MINI_MODEL)
  assert.equal(capturedStore, false)
  assert.ok(capturedInput.includes('Chào Lucas-mini'))
  assert.ok(capturedInput.includes('Ai là DOP trong team?'))
  assert.ok(capturedSystem.includes('LUCASTEAM'))
})

test('handleLucasMiniRequest maps upstream quota and auth errors accurately', async () => {
  const quotaRes = await handleLucasMiniRequest(
    { message: 'Hello', lang: 'en' },
    'test-key',
    async () => {
      throw new Error('429 RESOURCE_EXHAUSTED')
    }
  )
  assert.equal(quotaRes.status, 429)

  const authRes = await handleLucasMiniRequest(
    { message: 'Hello', lang: 'en' },
    'test-key',
    async () => {
      throw new Error('403 PERMISSION_DENIED')
    }
  )
  assert.equal(authRes.status, 403)
})

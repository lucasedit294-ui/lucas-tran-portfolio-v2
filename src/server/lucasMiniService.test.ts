import test from 'node:test'
import assert from 'node:assert/strict'
import {
  extractGroundedSources,
  handleLucasMiniRequest,
  LUCAS_MINI_MAX_MESSAGE_LENGTH,
  LUCAS_MINI_MODEL,
  needsLiveWebSearch,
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

test('handleLucasMiniRequest uses gemini-helium directly for general & portfolio queries and enables google_search for live research', async () => {
  assert.equal(needsLiveWebSearch('Christopher Nolan là ai?'), false)
  assert.equal(needsLiveWebSearch('Tra cứu phim mới nhất của Nolan'), true)

  const capturedCalls: Array<{ model: string; hasSearch: boolean }> = []

  const generalRes = await handleLucasMiniRequest(
    {
      message: 'Christopher Nolan là ai?',
      lang: 'vi',
      history: [{ role: 'user', text: 'Chào Lucas-mini' }],
    },
    'test-key',
    async (params) => {
      capturedCalls.push({ model: params.model, hasSearch: Boolean(params.tools?.length) })
      return {
        output_text: '  Christopher Nolan là đạo diễn điện ảnh nổi tiếng với Inception, Interstellar và Oppenheimer.  ',
      }
    }
  )

  assert.equal(generalRes.status, 200)
  assert.deepEqual(generalRes.body, {
    reply: 'Christopher Nolan là đạo diễn điện ảnh nổi tiếng với Inception, Interstellar và Oppenheimer.',
  })
  assert.deepEqual(capturedCalls[0], { model: LUCAS_MINI_MODEL, hasSearch: false })

  const searchRes = await handleLucasMiniRequest(
    { message: 'Tra cứu phim mới nhất của Nolan', lang: 'vi' },
    'test-key',
    async (params) => {
      capturedCalls.push({ model: params.model, hasSearch: Boolean(params.tools?.length) })
      return {
        output_text: 'Phim mới nhất của Christopher Nolan là The Odyssey.',
        steps: [
          {
            type: 'model_output',
            content: [
              {
                type: 'text',
                annotations: [
                  { type: 'url_citation', url: 'https://en.wikipedia.org/wiki/Christopher_Nolan', title: 'Wikipedia' },
                  { type: 'url_citation', url: 'javascript:alert(1)', title: 'Bad URL' },
                ],
              },
            ],
          },
        ],
      }
    }
  )

  assert.equal(searchRes.status, 200)
  assert.deepEqual(searchRes.body, {
    reply: 'Phim mới nhất của Christopher Nolan là The Odyssey.',
    sources: [{ url: 'https://en.wikipedia.org/wiki/Christopher_Nolan', title: 'Wikipedia' }],
  })
  assert.deepEqual(capturedCalls[1], { model: 'gemini-helium', hasSearch: true })
})

test('handleLucasMiniRequest falls back cleanly to plain gemini-helium when search grounding hits quota', async () => {
  let attempts = 0
  const res = await handleLucasMiniRequest(
    { message: 'Tra cứu tin tức phim ảnh hôm nay', lang: 'vi' },
    'test-key',
    async (params) => {
      attempts += 1
      if (params.tools?.length) {
        throw new Error('429 RESOURCE_EXHAUSTED')
      }
      return { output_text: 'Mình vẫn trả lời mượt từ kiến thức Gemini Helium nhé!' }
    }
  )

  assert.equal(attempts, 2)
  assert.equal(res.status, 200)
  assert.deepEqual(res.body, { reply: 'Mình vẫn trả lời mượt từ kiến thức Gemini Helium nhé!' })
})

test('extractGroundedSources caps at 3 unique http(s) URLs with fallback host titles', () => {
  const sources = extractGroundedSources([
    {
      type: 'model_output',
      content: [
        {
          type: 'text',
          annotations: [
            { type: 'url_citation', url: 'https://www.imdb.com/name/nm0634240/' },
            { type: 'url_citation', url: 'https://variety.com/t/christopher-nolan/', title: 'Variety' },
            { type: 'url_citation', url: 'https://www.oscars.org/', title: 'Oscars' },
            { type: 'url_citation', url: 'https://example.com/extra', title: 'Extra' },
          ],
        },
      ],
    },
  ])

  assert.equal(sources.length, 3)
  assert.deepEqual(sources[0], { url: 'https://www.imdb.com/name/nm0634240/', title: 'imdb.com' })
  assert.deepEqual(sources[1], { url: 'https://variety.com/t/christopher-nolan/', title: 'Variety' })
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

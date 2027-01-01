import test from 'node:test'
import assert from 'node:assert/strict'
import {
  extractGroundedSources,
  handleLucasMiniRequest,
  LUCAS_MINI_MAX_MESSAGE_LENGTH,
  LUCAS_MINI_MODEL,
  needsLiveWebSearch,
  normalizeSearchQuery,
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

test('normalizeSearchQuery strips conversational Vietnamese and English fillers cleanly', () => {
  assert.equal(normalizeSearchQuery('Christopher Nolan là ai?'), 'Christopher Nolan')
  assert.equal(normalizeSearchQuery('Tra cứu phim mới nhất của Nolan'), 'phim mới nhất Nolan')
  assert.equal(normalizeSearchQuery('Who is Denis Villeneuve?'), 'Denis Villeneuve')
})

test('handleLucasMiniRequest routes portfolio queries directly and augments external queries with fast web research', async () => {
  assert.equal(needsLiveWebSearch('Các dự án nổi bật của Lucas?'), false)
  assert.equal(needsLiveWebSearch('Thiết bị quay & báo giá tham khảo?'), false)
  assert.equal(needsLiveWebSearch('Christopher Nolan là ai?'), true)
  assert.equal(needsLiveWebSearch('Tra cứu phim mới nhất của Nolan'), true)

  const capturedCalls: Array<{ model: string; thinking: string; hasContext: boolean }> = []
  let webFetchCount = 0

  const fakeWebFetcher = async () => {
    webFetchCount += 1
    return {
      contextText: '- [Wikipedia: Christopher Nolan] Đạo diễn người Anh - Mỹ nổi tiếng.',
      sources: [
        {
          url: 'https://vi.wikipedia.org/wiki/Christopher_Nolan',
          title: 'Christopher Nolan · Wikipedia',
        },
      ],
    }
  }

  const portfolioRes = await handleLucasMiniRequest(
    {
      message: 'Các dự án nổi bật của Lucas?',
      lang: 'vi',
      history: [{ role: 'user', text: 'Chào Lucas-mini' }],
    },
    'test-key',
    async (params) => {
      capturedCalls.push({
        model: params.model,
        thinking: params.generation_config.thinking_level,
        hasContext: params.input.includes('KẾT QUẢ TRA CỨU NHANH'),
      })
      return {
        output_text: '  Lucas nổi bật với Bài Ca Đất Phương Nam, The Coffee Factory và ATAD YEP 2026.  ',
      }
    },
    fakeWebFetcher
  )

  assert.equal(portfolioRes.status, 200)
  assert.equal(webFetchCount, 0)
  assert.deepEqual(portfolioRes.body, {
    reply: 'Lucas nổi bật với Bài Ca Đất Phương Nam, The Coffee Factory và ATAD YEP 2026.',
  })
  assert.deepEqual(capturedCalls[0], {
    model: LUCAS_MINI_MODEL,
    thinking: 'minimal',
    hasContext: false,
  })

  const searchRes = await handleLucasMiniRequest(
    { message: 'Christopher Nolan là ai?', lang: 'vi' },
    'test-key',
    async (params) => {
      capturedCalls.push({
        model: params.model,
        thinking: params.generation_config.thinking_level,
        hasContext: params.input.includes('KẾT QUẢ TRA CỨU NHANH'),
      })
      return {
        output_text:
          'Christopher Nolan là đạo diễn điện ảnh nổi tiếng với Inception, Interstellar và Oppenheimer.',
      }
    },
    fakeWebFetcher
  )

  assert.equal(searchRes.status, 200)
  assert.equal(webFetchCount, 1)
  assert.deepEqual(searchRes.body, {
    reply:
      'Christopher Nolan là đạo diễn điện ảnh nổi tiếng với Inception, Interstellar và Oppenheimer.',
    sources: [
      {
        url: 'https://vi.wikipedia.org/wiki/Christopher_Nolan',
        title: 'Christopher Nolan · Wikipedia',
      },
    ],
  })
  assert.deepEqual(capturedCalls[1], {
    model: 'gemini-3.5-flash-lite',
    thinking: 'minimal',
    hasContext: true,
  })
})

test('handleLucasMiniRequest gracefully answers even if web research fails', async () => {
  const res = await handleLucasMiniRequest(
    { message: 'Tra cứu tin tức phim ảnh hôm nay', lang: 'vi' },
    'test-key',
    async () => ({
      output_text: 'Mình vẫn trả lời mượt từ kiến thức Gemini Flash Lite nhé!',
    }),
    async () => {
      throw new Error('Network timeout')
    }
  )

  assert.equal(res.status, 200)
  assert.deepEqual(res.body, {
    reply: 'Mình vẫn trả lời mượt từ kiến thức Gemini Flash Lite nhé!',
  })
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
    { message: 'Chào Lucas', lang: 'en' },
    'test-key',
    async () => {
      throw new Error('429 RESOURCE_EXHAUSTED')
    }
  )
  assert.equal(quotaRes.status, 429)

  const authRes = await handleLucasMiniRequest(
    { message: 'Chào Lucas', lang: 'en' },
    'test-key',
    async () => {
      throw new Error('403 PERMISSION_DENIED')
    }
  )
  assert.equal(authRes.status, 403)
})

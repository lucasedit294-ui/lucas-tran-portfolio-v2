import { GoogleGenAI } from '@google/genai'
import {
  buildLucasMiniSystemInstruction,
  sanitizeChatHistory,
} from '../utils/lucasKnowledge.ts'

export const LUCAS_MINI_MODEL = 'gemini-3.5-flash-lite'
export const LUCAS_MINI_MAX_MESSAGE_LENGTH = 600
const WEB_RESEARCH_TIMEOUT_MS = 1200

export interface LucasMiniSource {
  url: string
  title: string
}

export interface LucasMiniRequestBody {
  message?: unknown
  history?: unknown
  lang?: unknown
}

export interface LucasMiniServiceResult {
  status: number
  body: { reply: string; sources?: LucasMiniSource[] } | { error: string }
}

export type LucasMiniStreamEvent =
  | { type: 'meta'; searched: boolean }
  | { type: 'delta'; text: string }
  | { type: 'done'; sources?: LucasMiniSource[]; searched: boolean }
  | { type: 'error'; error: string }

export interface QuickWebResearchResult {
  contextText: string
  sources: LucasMiniSource[]
}

export type WebResearchFetcher = (
  query: string,
  lang: 'vi' | 'en'
) => Promise<QuickWebResearchResult>

interface InteractionTextAnnotation {
  type?: string
  url?: string
  title?: string
}

interface InteractionContentBlock {
  type?: string
  annotations?: InteractionTextAnnotation[]
}

interface InteractionStepLike {
  type?: string
  content?: InteractionContentBlock[]
}

export interface LucasMiniInteractionRunner {
  (params: {
    model: string
    input: string
    system_instruction: string
    generation_config: { thinking_level: 'minimal' }
    store: false
  }): Promise<{ output_text?: string | null; steps?: unknown[] }>
}

const EXPLICIT_SEARCH_PATTERN =
  /\b(tra\s*cứu|tra\s*google|google|search|tìm\s*kiếm|mới\s*nhất|hôm\s*nay|hiện\s*tại|thời\s*tiết|tin\s*tức|latest|today|current|news|weather|price|giá\s+bán|ra\s*mắt|2026|2027)\b/i

const PORTFOLIO_TOPIC_PATTERN =
  /(lucas|anhemshoot|dự\s*án|project|showreel|báo\s*giá|gói\s*quay|dịch\s*vụ|quy\s*trình|ekip|đội\s*ngũ|thành\s*viên|liên\s*hệ|zalo|email|điện\s*thoại|sđt|đặt\s*lịch|brief|thư\s*viện|hậu\s*trường|bài\s*viết|khách\s*hàng|thương\s*hiệu|thiết\s*bị\s*(quay|của\s*lucas)|máy\s*quay\s*của|portfolio|atad|kokomi|bullsoneshot|coffee\s*factory|phương\s*mỹ\s*chi|dtap|clinlab|manulife|shinhan|petrovietnam|toshiba|royal\s*canin|vesak|nikkori|emerald|contact|pricing|quote|packages|crew|gear|services|^(xin\s*)?chào\b|^(hi|hello|hey)\b|bạn\s*là\s*ai|who\s*are\s*you)/i

/**
 * Smart routing:
 * - Explicit web search requests always run fast live web research (Google News + Wikipedia).
 * - Direct portfolio / booking / greeting queries answer immediately from embedded site data.
 * - External / general knowledge queries automatically run fast live web research (~350-500ms)
 *   so answers are current, concise, and backed by clickable sources without free-tier 429 hangs.
 */
export function needsLiveWebSearch(message: string): boolean {
  const trimmed = message.trim()
  if (!trimmed) return false
  if (EXPLICIT_SEARCH_PATTERN.test(trimmed)) return true
  if (PORTFOLIO_TOPIC_PATTERN.test(trimmed)) return false
  return true
}

/**
 * Extracts a clean search query from conversational Vietnamese/English questions.
 */
export function normalizeSearchQuery(rawMessage: string): string {
  const cleaned = rawMessage
    .replace(/[?!.,;:()[\]"']/g, ' ')
    .replace(
      /\b(cho\s*(mình|tôi|em|anh|chị)\s*hỏi|hãy|giúp\s*(mình|tôi)|tra\s*cứu|tra\s*google|tìm\s*kiếm|google|search|là\s*ai|là\s*gì|như\s*thế\s*nào|ở\s*đâu|khi\s*nào|bao\s*nhiêu|về|của|cho\s*biết|giải\s*thích|ngắn\s*gọn|nhé|nha|với|ạ|who\s+is|what\s+is|tell\s+me\s+about|explain|briefly)\b/gi,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim()

  return (cleaned.length >= 2 ? cleaned : rawMessage.trim()).slice(0, 110)
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Fast, zero-quota live web research (~350-500ms, capped at 1200ms) combining:
 * 1) Wikipedia API (VI/EN) for concise encyclopedic facts (people, films, gear, concepts)
 * 2) Google News RSS Search for recent headlines & live updates
 */
export async function fetchQuickWebResearch(
  rawMessage: string,
  lang: 'vi' | 'en'
): Promise<QuickWebResearchResult> {
  const query = normalizeSearchQuery(rawMessage)
  if (!query) return { contextText: '', sources: [] }

  const encoded = encodeURIComponent(query)
  const wikiHost = lang === 'en' ? 'en.wikipedia.org' : 'vi.wikipedia.org'
  const gnewsParams =
    lang === 'en' ? 'hl=en-US&gl=US&ceid=US:en' : 'hl=vi&gl=VN&ceid=VN:vi'

  const [wikiData, gnewsXml] = await Promise.all([
    fetch(
      `https://${wikiHost}/w/api.php?action=query&list=search&srsearch=${encoded}&srlimit=2&utf8=&format=json`,
      {
        headers: { 'User-Agent': 'LucasPortfolioAssistant/1.0' },
        signal: AbortSignal.timeout(WEB_RESEARCH_TIMEOUT_MS),
      }
    )
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null),
    fetch(`https://news.google.com/rss/search?q=${encoded}&${gnewsParams}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(WEB_RESEARCH_TIMEOUT_MS),
    })
      .then((res) => (res.ok ? res.text() : ''))
      .catch(() => ''),
  ])

  const snippets: string[] = []
  const sources: LucasMiniSource[] = []
  const seenUrls = new Set<string>()

  // 1. Wikipedia results
  const wikiHits = (
    wikiData as { query?: { search?: Array<{ title?: string; snippet?: string }> } } | null
  )?.query?.search

  if (Array.isArray(wikiHits)) {
    for (const hit of wikiHits.slice(0, 2)) {
      const title = typeof hit.title === 'string' ? hit.title.trim() : ''
      const snippet = typeof hit.snippet === 'string' ? decodeHtmlEntities(hit.snippet) : ''
      if (!title) continue
      const url = `https://${wikiHost}/wiki/${encodeURIComponent(title.replace(/\s+/g, '_'))}`
      if (!seenUrls.has(url) && sources.length < 3) {
        seenUrls.add(url)
        sources.push({ url, title: `${title} · Wikipedia` })
      }
      if (snippet) {
        snippets.push(`- [Wikipedia: ${title}] ${snippet}`)
      }
    }
  }

  // 2. Google News RSS top 2 items
  if (typeof gnewsXml === 'string' && gnewsXml.includes('<item>')) {
    const itemRegex = /<item>([\s\S]*?)<\/item>/g
    let match: RegExpExecArray | null
    let count = 0
    while ((match = itemRegex.exec(gnewsXml)) !== null && count < 2) {
      const block = match[1]
      const titleMatch = /<title>([\s\S]*?)<\/title>/i.exec(block)
      const linkMatch = /<link>([\s\S]*?)<\/link>/i.exec(block)
      const pubMatch = /<pubDate>([\s\S]*?)<\/pubDate>/i.exec(block)
      const title = titleMatch ? decodeHtmlEntities(titleMatch[1]) : ''
      const url = linkMatch ? linkMatch[1].trim() : ''
      const pubDate = pubMatch ? decodeHtmlEntities(pubMatch[1]) : ''
      if (!title) continue
      count += 1
      snippets.push(`- [Google News] ${title}${pubDate ? ` (${pubDate.slice(0, 16)})` : ''}`)
      if (/^https?:\/\//i.test(url) && !seenUrls.has(url) && sources.length < 3) {
        seenUrls.add(url)
        sources.push({
          url,
          title: title.length > 44 ? `${title.slice(0, 41)}...` : title,
        })
      }
    }
  }

  return {
    contextText: snippets.join('\n'),
    sources,
  }
}

function collectSourcesFromAnnotations(
  annotations: InteractionTextAnnotation[] | undefined,
  seen: Set<string>,
  sources: LucasMiniSource[]
): void {
  if (!Array.isArray(annotations)) return
  for (const ann of annotations) {
    if (sources.length >= 3) return
    if (ann?.type !== 'url_citation' || typeof ann.url !== 'string') continue
    const trimmedUrl = ann.url.trim()
    if (!/^https?:\/\//i.test(trimmedUrl) || seen.has(trimmedUrl)) continue

    seen.add(trimmedUrl)
    let title = typeof ann.title === 'string' ? ann.title.trim() : ''
    if (!title) {
      try {
        title = new URL(trimmedUrl).hostname.replace(/^www\./, '')
      } catch {
        title = 'Google Search'
      }
    }
    sources.push({ url: trimmedUrl, title })
  }
}

/**
 * Extracts up to 3 deduplicated, http(s)-only grounded web citations from
 * Gemini Interactions API `model_output` steps.
 */
export function extractGroundedSources(steps: unknown[] | undefined): LucasMiniSource[] {
  if (!Array.isArray(steps)) return []
  const seen = new Set<string>()
  const sources: LucasMiniSource[] = []

  for (const rawStep of steps) {
    if (!rawStep || typeof rawStep !== 'object') continue
    const step = rawStep as InteractionStepLike
    if (step.type !== 'model_output' || !Array.isArray(step.content)) continue

    for (const block of step.content) {
      if (!block || block.type !== 'text') continue
      collectSourcesFromAnnotations(block.annotations, seen, sources)
      if (sources.length >= 3) return sources
    }
  }

  return sources
}

let cachedClientKey = ''
let cachedClient: GoogleGenAI | null = null

function getGeminiClient(apiKey: string): GoogleGenAI {
  if (!cachedClient || cachedClientKey !== apiKey) {
    cachedClientKey = apiKey
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
        timeout: 15000,
      },
    })
  }
  return cachedClient
}

interface ValidatedPayload {
  rawMessage: string
  lang: 'vi' | 'en'
  basePromptInput: string
  systemInstruction: string
  useSearch: boolean
}

function validateAndPrepareRequest(
  payload: LucasMiniRequestBody | null | undefined,
  rawApiKey: string | undefined,
  allowMissingKey: boolean
):
  | { ok: true; data: ValidatedPayload; apiKey: string }
  | { ok: false; result: LucasMiniServiceResult } {
  const rawMessage = typeof payload?.message === 'string' ? payload.message.trim() : ''
  const lang: 'vi' | 'en' = payload?.lang === 'en' ? 'en' : 'vi'

  if (!rawMessage) {
    return {
      ok: false,
      result: {
        status: 400,
        body: {
          error:
            lang === 'vi'
              ? 'Vui lòng nhập câu hỏi để Lucas-mini hỗ trợ.'
              : 'Please enter a question for Lucas-mini.',
        },
      },
    }
  }

  if (rawMessage.length > LUCAS_MINI_MAX_MESSAGE_LENGTH) {
    return {
      ok: false,
      result: {
        status: 400,
        body: {
          error:
            lang === 'vi'
              ? 'Câu hỏi hơi dài, bạn rút gọn dưới 600 ký tự nhé.'
              : 'Please keep your message under 600 characters.',
        },
      },
    }
  }

  const apiKey = rawApiKey?.trim() ?? ''
  if (!apiKey && !allowMissingKey) {
    return {
      ok: false,
      result: {
        status: 503,
        body: {
          error:
            lang === 'vi'
              ? 'Lucas-mini chưa sẵn sàng vì máy chủ chưa có GEMINI_API_KEY.'
              : 'Lucas-mini is unavailable because GEMINI_API_KEY is not configured on the server.',
        },
      },
    }
  }

  const history = sanitizeChatHistory(payload?.history)
  const historyTranscript =
    history.length > 0
      ? history
          .map((turn) => `${turn.role === 'user' ? 'Khách' : 'Lucas-mini'}: ${turn.text}`)
          .join('\n')
      : ''

  const basePromptInput = historyTranscript
    ? `Lịch sử trò chuyện gần đây:\n${historyTranscript}\n\nCâu hỏi mới nhất của khách:\n${rawMessage}`
    : rawMessage

  return {
    ok: true,
    apiKey,
    data: {
      rawMessage,
      lang,
      basePromptInput,
      systemInstruction: buildLucasMiniSystemInstruction(lang),
      useSearch: needsLiveWebSearch(rawMessage),
    },
  }
}

function buildAugmentedPrompt(basePrompt: string, researchContext: string): string {
  if (!researchContext) return basePrompt
  return `${basePrompt}\n\n[KẾT QUẢ TRA CỨU NHANH TỪ GOOGLE & WIKIPEDIA — dùng để trả lời gọn 2–4 câu, chính xác, tự nhiên]:\n${researchContext}`
}

function mapUpstreamError(err: unknown, lang: 'vi' | 'en'): LucasMiniServiceResult {
  const errMsg = err instanceof Error ? err.message : String(err)
  console.error('[Lucas-mini] Gemini API error:', errMsg)
  const isQuota = /429|RESOURCE_EXHAUSTED/i.test(errMsg)
  const isAuth = /401|403|API_KEY_INVALID|PERMISSION_DENIED/i.test(errMsg)

  return {
    status: isQuota ? 429 : isAuth ? 403 : 502,
    body: {
      error: isQuota
        ? lang === 'vi'
          ? 'Lucas-mini đang tạm quá tải lượt hỏi. Bạn thử lại sau ít phút nhé.'
          : 'Lucas-mini is temporarily rate-limited. Please try again in a moment.'
        : isAuth
        ? lang === 'vi'
          ? 'Không thể xác thực Gemini API key trên máy chủ.'
          : 'Unable to authenticate the Gemini API key on the server.'
        : lang === 'vi'
        ? 'Không thể kết nối tới Lucas-mini lúc này. Bạn thử lại sau nhé.'
        : 'Unable to reach Lucas-mini right now. Please try again shortly.',
    },
  }
}

/**
 * Shared server-side JSON handler for Lucas-mini used by Express (server.ts),
 * Vercel (api/lucas-mini.ts), and Netlify (netlify/functions/lucas-mini.ts).
 */
export async function handleLucasMiniRequest(
  payload: LucasMiniRequestBody | null | undefined,
  rawApiKey: string | undefined,
  runner?: LucasMiniInteractionRunner,
  researchFetcher: WebResearchFetcher = fetchQuickWebResearch
): Promise<LucasMiniServiceResult> {
  const prep = validateAndPrepareRequest(payload, rawApiKey, Boolean(runner))
  if (!prep.ok) return prep.result

  const { rawMessage, lang, basePromptInput, systemInstruction, useSearch } = prep.data
  const executeInteraction: LucasMiniInteractionRunner =
    runner ??
    ((params) => {
      const ai = getGeminiClient(prep.apiKey)
      return ai.interactions.create(params)
    })

  try {
    let webResearch: QuickWebResearchResult = { contextText: '', sources: [] }
    if (useSearch) {
      webResearch = await researchFetcher(rawMessage, lang).catch(() => ({
        contextText: '',
        sources: [],
      }))
    }

    const promptInput = buildAugmentedPrompt(basePromptInput, webResearch.contextText)
    const interaction = await executeInteraction({
      model: LUCAS_MINI_MODEL,
      input: promptInput,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'minimal' },
      store: false,
    })

    const reply = interaction.output_text?.trim()
    if (!reply) {
      return {
        status: 502,
        body: {
          error:
            lang === 'vi'
              ? 'Lucas-mini chưa nhận được phản hồi từ mô hình. Bạn thử hỏi lại nhé.'
              : 'Lucas-mini received an empty response. Please try again.',
        },
      }
    }

    const modelSources = extractGroundedSources(interaction.steps)
    const combinedSources =
      webResearch.sources.length > 0 ? webResearch.sources : modelSources

    return {
      status: 200,
      body: combinedSources.length > 0 ? { reply, sources: combinedSources } : { reply },
    }
  } catch (err: unknown) {
    return mapUpstreamError(err, lang)
  }
}

/**
 * Low-latency streaming handler for Lucas-mini (SSE on Express & Vercel).
 * Uses gemini-3.5-flash-lite with minimal thinking (~1s TTFT) + fast Google News/Wikipedia
 * lookup (~400ms) for external questions without any free-tier 429 retry hangs.
 */
export async function streamLucasMiniResponse(
  payload: LucasMiniRequestBody | null | undefined,
  rawApiKey: string | undefined,
  emit: (event: LucasMiniStreamEvent) => void,
  researchFetcher: WebResearchFetcher = fetchQuickWebResearch
): Promise<void> {
  const prep = validateAndPrepareRequest(payload, rawApiKey, false)
  if (!prep.ok) {
    emit({
      type: 'error',
      error: 'error' in prep.result.body ? prep.result.body.error : 'Invalid request.',
    })
    return
  }

  const { rawMessage, lang, basePromptInput, systemInstruction, useSearch } = prep.data
  const ai = getGeminiClient(prep.apiKey)

  try {
    emit({ type: 'meta', searched: useSearch })

    let webResearch: QuickWebResearchResult = { contextText: '', sources: [] }
    if (useSearch) {
      webResearch = await researchFetcher(rawMessage, lang).catch(() => ({
        contextText: '',
        sources: [],
      }))
    }

    const promptInput = buildAugmentedPrompt(basePromptInput, webResearch.contextText)
    const stream = await ai.interactions.create({
      model: LUCAS_MINI_MODEL,
      input: promptInput,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'minimal' },
      stream: true,
      store: false,
    })

    let emittedAnyText = false
    const seenUrls = new Set<string>(webResearch.sources.map((s) => s.url))
    const collectedSources: LucasMiniSource[] = [...webResearch.sources]

    for await (const rawEvent of stream as AsyncIterable<unknown>) {
      if (!rawEvent || typeof rawEvent !== 'object') continue
      const ev = rawEvent as {
        event_type?: string
        delta?: { type?: string; text?: string; annotations?: InteractionTextAnnotation[] }
        interaction?: { steps?: unknown[] }
      }

      if (ev.event_type === 'step.delta' && ev.delta?.type === 'text') {
        if (ev.delta.text) {
          emittedAnyText = true
          emit({ type: 'delta', text: ev.delta.text })
        }
        collectSourcesFromAnnotations(ev.delta.annotations, seenUrls, collectedSources)
      } else if (ev.event_type === 'interaction.completed' && ev.interaction?.steps) {
        const finalSources = extractGroundedSources(ev.interaction.steps)
        for (const src of finalSources) {
          if (collectedSources.length >= 3) break
          if (!seenUrls.has(src.url)) {
            seenUrls.add(src.url)
            collectedSources.push(src)
          }
        }
      }
    }

    if (!emittedAnyText) {
      emit({
        type: 'error',
        error:
          lang === 'vi'
            ? 'Lucas-mini chưa nhận được phản hồi từ mô hình. Bạn thử hỏi lại nhé.'
            : 'Lucas-mini received an empty response. Please try again.',
      })
      return
    }

    emit({
      type: 'done',
      searched: useSearch,
      ...(collectedSources.length > 0 ? { sources: collectedSources } : {}),
    })
  } catch (err: unknown) {
    const mapped = mapUpstreamError(err, lang)
    emit({
      type: 'error',
      error: 'error' in mapped.body ? mapped.body.error : 'Unexpected error.',
    })
  }
}

import { GoogleGenAI } from '@google/genai'
import {
  buildLucasMiniSystemInstruction,
  sanitizeChatHistory,
} from '../utils/lucasKnowledge.ts'

export const LUCAS_MINI_MODEL = 'gemini-helium'
export const LUCAS_MINI_MAX_MESSAGE_LENGTH = 600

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
    tools?: Array<{ type: 'google_search' }>
    generation_config: { thinking_level: 'low' }
    store: false
  }): Promise<{ output_text?: string | null; steps?: unknown[] }>
}

const LIVE_SEARCH_PATTERN =
  /\b(tra\s*cứu|tra\s*google|google|search|tìm\s*kiếm|mới\s*nhất|hôm\s*nay|hiện\s*tại|thời\s*tiết|tin\s*tức|latest|today|current|news|weather|price|giá\s+bán|ra\s*mắt|2026|2027)\b/i

/**
 * Detects whether a query likely benefits from live Google Search grounding
 * (recent events, live facts, or explicit search requests).
 */
export function needsLiveWebSearch(message: string): boolean {
  return LIVE_SEARCH_PATTERN.test(message)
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
      if (!block || block.type !== 'text' || !Array.isArray(block.annotations)) continue
      for (const ann of block.annotations) {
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
        if (sources.length >= 3) return sources
      }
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
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  }
  return cachedClient
}

/**
 * Shared server-side handler for Lucas-mini used by Express (server.ts),
 * Vercel (api/lucas-mini.ts), and Netlify (netlify/functions/lucas-mini.ts).
 */
export async function handleLucasMiniRequest(
  payload: LucasMiniRequestBody | null | undefined,
  rawApiKey: string | undefined,
  runner?: LucasMiniInteractionRunner
): Promise<LucasMiniServiceResult> {
  const rawMessage = typeof payload?.message === 'string' ? payload.message.trim() : ''
  const lang: 'vi' | 'en' = payload?.lang === 'en' ? 'en' : 'vi'

  if (!rawMessage) {
    return {
      status: 400,
      body: {
        error:
          lang === 'vi'
            ? 'Vui lòng nhập câu hỏi để Lucas-mini hỗ trợ.'
            : 'Please enter a question for Lucas-mini.',
      },
    }
  }

  if (rawMessage.length > LUCAS_MINI_MAX_MESSAGE_LENGTH) {
    return {
      status: 400,
      body: {
        error:
          lang === 'vi'
            ? 'Câu hỏi hơi dài, bạn rút gọn dưới 600 ký tự nhé.'
            : 'Please keep your message under 600 characters.',
      },
    }
  }

  const apiKey = rawApiKey?.trim()
  if (!apiKey && !runner) {
    return {
      status: 503,
      body: {
        error:
          lang === 'vi'
            ? 'Lucas-mini chưa sẵn sàng vì máy chủ chưa có GEMINI_API_KEY.'
            : 'Lucas-mini is unavailable because GEMINI_API_KEY is not configured on the server.',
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

  const promptInput = historyTranscript
    ? `Lịch sử trò chuyện gần đây:\n${historyTranscript}\n\nCâu hỏi mới nhất của khách:\n${rawMessage}`
    : rawMessage

  const executeInteraction: LucasMiniInteractionRunner =
    runner ??
    ((params) => {
      const ai = getGeminiClient(apiKey!)
      return ai.interactions.create(params)
    })

  const systemInstruction = buildLucasMiniSystemInstruction(lang)
  const useSearch = needsLiveWebSearch(rawMessage)

  try {
    let interaction: { output_text?: string | null; steps?: unknown[] }
    if (useSearch) {
      try {
        interaction = await executeInteraction({
          model: LUCAS_MINI_MODEL,
          input: promptInput,
          system_instruction: systemInstruction,
          tools: [{ type: 'google_search' }],
          generation_config: { thinking_level: 'low' },
          store: false,
        })
      } catch (searchErr: unknown) {
        const searchErrMsg = searchErr instanceof Error ? searchErr.message : String(searchErr)
        // Free-tier keys may lack Google Search grounding quota (429); retry with plain gemini-helium.
        if (/429|RESOURCE_EXHAUSTED|quota/i.test(searchErrMsg)) {
          interaction = await executeInteraction({
            model: LUCAS_MINI_MODEL,
            input: promptInput,
            system_instruction: systemInstruction,
            generation_config: { thinking_level: 'low' },
            store: false,
          })
        } else {
          throw searchErr
        }
      }
    } else {
      interaction = await executeInteraction({
        model: LUCAS_MINI_MODEL,
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      })
    }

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

    const sources = extractGroundedSources(interaction.steps)
    return {
      status: 200,
      body: sources.length > 0 ? { reply, sources } : { reply },
    }
  } catch (err: unknown) {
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
}

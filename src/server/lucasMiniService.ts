import { GoogleGenAI } from '@google/genai'
import {
  buildLucasMiniSystemInstruction,
  sanitizeChatHistory,
} from '../utils/lucasKnowledge.ts'

export const LUCAS_MINI_MODEL = 'gemini-3.5-flash-lite'
export const LUCAS_MINI_MAX_MESSAGE_LENGTH = 600

export interface LucasMiniRequestBody {
  message?: unknown
  history?: unknown
  lang?: unknown
}

export interface LucasMiniServiceResult {
  status: number
  body: { reply: string } | { error: string }
}

export interface LucasMiniInteractionRunner {
  (params: {
    model: string
    input: string
    system_instruction: string
    generation_config: { thinking_level: 'minimal' }
    store: false
  }): Promise<{ output_text?: string | null }>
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
 * Shared server-side handler for Lucas-mini used by both the Express server (server.ts)
 * and the Netlify Function (netlify/functions/lucas-mini.ts).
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

  try {
    const interaction = await executeInteraction({
      model: LUCAS_MINI_MODEL,
      input: promptInput,
      system_instruction: buildLucasMiniSystemInstruction(lang),
      generation_config: {
        thinking_level: 'minimal',
      },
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

    return { status: 200, body: { reply } }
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

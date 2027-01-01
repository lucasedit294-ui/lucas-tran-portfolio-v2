import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, RotateCcw, Send, X } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { LucasMiniMascot } from './LucasMiniMascot'

interface ChatSource {
  url: string
  title: string
}

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  sources?: ChatSource[]
  isError?: boolean
  isStreaming?: boolean
}

interface LucasMiniAssistantProps {
  onGoContact: () => void
}

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

const QUICK_PROMPTS = {
  vi: [
    'Các dự án nổi bật của Lucas?',
    'Thiết bị quay & báo giá tham khảo?',
    'Christopher Nolan là ai?',
  ],
  en: [
    'What are Lucas’s featured projects?',
    'Camera gear & reference packages?',
    'Who is Christopher Nolan?',
  ],
}

function createWelcomeMessage(lang: 'vi' | 'en'): ChatMessage {
  return {
    id: `welcome-${lang}`,
    role: 'assistant',
    text:
      lang === 'vi'
        ? 'Xin chào! Mình là Lucas-mini. Cần hỏi về Lucas Tran, ekip LUCASTEAM, báo giá quay dựng hay tra cứu nhanh kiến thức qua Google cứ nhắn tớ nhé.'
        : 'Hi there! I’m Lucas-mini. Ask me about Lucas Tran, LUCASTEAM crew, pricing, or any quick question powered by Google Search.',
  }
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>
  })
}

export const LucasMiniAssistant: React.FC<LucasMiniAssistantProps> = ({ onGoContact }) => {
  const { lang } = usePreferences()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [searchingWeb, setSearchingWeb] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [greetingReady, setGreetingReady] = useState(false)
  const [welcomeWave, setWelcomeWave] = useState(false)
  const [bubbleDismissed, setBubbleDismissed] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage(lang)])
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    const showTimer = window.setTimeout(() => {
      setGreetingReady(true)
      setWelcomeWave(true)
    }, 900)
    const settleTimer = window.setTimeout(() => {
      setWelcomeWave(false)
    }, 4500)
    const mobileAutoHideTimer = isMobile
      ? window.setTimeout(() => {
          setBubbleDismissed(true)
        }, 6500)
      : null

    const onScroll = () => {
      if (window.innerWidth < 768 && window.scrollY > 140) {
        setBubbleDismissed(true)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(settleTimer)
      if (mobileAutoHideTimer) window.clearTimeout(mobileAutoHideTimer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id.startsWith('welcome-')
        ? [createWelcomeMessage(lang)]
        : prev
    )
  }, [lang])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.setTimeout(() => inputRef.current?.focus(), 160)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (!listRef.current) return
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, loading, open])

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed || loading) return

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    }

    const historyPayload = messages
      .filter((m) => !m.id.startsWith('welcome-') && !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }))

    const assistantMsgId = `a-${Date.now()}`

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setSearchingWeb(false)
    setLastFailedPrompt(null)

    try {
      const response = await fetch('/api/lucas-mini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream, application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          lang,
        }),
      })

      const contentType = response.headers.get('content-type') || ''

      // Live SSE streaming path (Express & Vercel)
      if (response.ok && contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''
        let accumulated = ''
        let receivedSources: ChatSource[] | undefined
        let streamError: string | null = null
        let bubbleInserted = false

        const upsertStreamingBubble = (text: string, isStreaming: boolean, sources?: ChatSource[]) => {
          setMessages((prev) => {
            if (!bubbleInserted) {
              bubbleInserted = true
              return [
                ...prev,
                {
                  id: assistantMsgId,
                  role: 'assistant',
                  text,
                  sources,
                  isStreaming,
                },
              ]
            }
            return prev.map((m) =>
              m.id === assistantMsgId ? { ...m, text, sources, isStreaming } : m
            )
          })
        }

        const processLine = (line: string) => {
          if (!line.startsWith('data:')) return
          const jsonStr = line.slice(5).trim()
          if (!jsonStr) return
          try {
            const event = JSON.parse(jsonStr) as {
              type?: string
              text?: string
              searched?: boolean
              sources?: ChatSource[]
              error?: string
            }
            if (event.type === 'meta') {
              setSearchingWeb(Boolean(event.searched))
            } else if (event.type === 'delta' && event.text) {
              accumulated += event.text
              upsertStreamingBubble(accumulated, true, receivedSources)
            } else if (event.type === 'done') {
              if (Array.isArray(event.sources) && event.sources.length > 0) {
                receivedSources = event.sources
              }
              if (accumulated.trim()) {
                upsertStreamingBubble(accumulated.trim(), false, receivedSources)
              }
            } else if (event.type === 'error' && event.error) {
              streamError = event.error
            }
          } catch {
            // Ignore malformed SSE keep-alive chunks
          }
        }

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''
          for (const line of lines) {
            processLine(line.trim())
          }
        }
        if (buffer.trim()) {
          processLine(buffer.trim())
        }

        if (streamError && !accumulated.trim()) {
          throw new Error(streamError)
        }
        if (!accumulated.trim()) {
          throw new Error(
            lang === 'vi'
              ? 'Lucas-mini chưa nhận được phản hồi. Bạn thử hỏi lại nhé.'
              : 'Lucas-mini received an empty response. Please try again.'
          )
        }

        // Ensure streaming cursor is cleared at end
        upsertStreamingBubble(accumulated.trim(), false, receivedSources)
        return
      }

      // Standard JSON fallback path
      const data = (await response.json().catch(() => ({}))) as {
        reply?: string
        sources?: ChatSource[]
        error?: string
      }

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            (lang === 'vi'
              ? 'Lucas-mini tạm thời không phản hồi. Bạn thử lại nhé.'
              : 'Lucas-mini could not respond right now. Please try again.')
        )
      }

      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          role: 'assistant',
          text: data.reply!,
          sources: Array.isArray(data.sources) ? data.sources : undefined,
        },
      ])
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : lang === 'vi'
          ? 'Đã có lỗi kết nối tới Lucas-mini.'
          : 'Connection error reaching Lucas-mini.'
      setLastFailedPrompt(trimmed)
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== assistantMsgId),
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: message,
          isError: true,
        },
      ])
    } finally {
      setLoading(false)
      setSearchingWeb(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void sendMessage(input)
  }

  const handleReset = () => {
    setMessages([createWelcomeMessage(lang)])
    setLastFailedPrompt(null)
    setInput('')
  }

  const handleOpenChat = () => {
    setOpen(true)
  }

  const showQuickPrompts = messages.length <= 1 && !loading
  const showGreetingBubble = !open && greetingReady && !bubbleDismissed
  const hasActiveStreamingBubble = messages.some((m) => m.isStreaming)

  return (
    <div className="fixed right-3 bottom-3.5 md:right-7 md:bottom-11 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section
            key="lucas-mini-panel"
            data-testid="lucas-mini-panel"
            role="dialog"
            aria-label="Lucas-mini AI Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_CINEMA }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[72vh] flex flex-col bg-[#050505] border border-[#313131] shadow-[0_18px_50px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#313131] bg-black flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 bg-[#050505] border border-[#E34510]/80 text-[#F3F4F6] inline-flex items-center justify-center shrink-0">
                  <LucasMiniMascot variant="avatar" className="w-8 h-8" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3F4F6] block">
                    LUCAS-MINI
                  </span>
                  <p className="font-mono-label text-[8.5px] uppercase tracking-[0.14em] text-[#666666] truncate">
                    {lang === 'vi'
                      ? 'TRỢ LÝ AI · PORTFOLIO & GOOGLE'
                      : 'AI ASSISTANT · PORTFOLIO & SEARCH'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title={lang === 'vi' ? 'Làm mới hội thoại' : 'Reset chat'}
                  aria-label={lang === 'vi' ? 'Làm mới hội thoại' : 'Reset chat'}
                  className="w-7 h-7 inline-flex items-center justify-center text-[#666666] hover:text-[#E34510] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={lang === 'vi' ? 'Đóng Lucas-mini' : 'Close Lucas-mini'}
                  className="w-7 h-7 inline-flex items-center justify-center text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              data-testid="lucas-mini-messages"
              className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 min-h-[220px] max-h-[340px]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] px-3 py-2.5 text-[12.5px] leading-[1.6] whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#E34510] text-white font-medium'
                        : msg.isError
                        ? 'bg-[#E34510]/10 border border-[#E34510] text-[#F3F4F6]'
                        : 'bg-black border border-[#313131] text-[#F3F4F6]'
                    }`}
                  >
                    {msg.role === 'assistant' ? renderFormattedText(msg.text) : msg.text}
                    {msg.isStreaming && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#E34510] animate-pulse"
                      />
                    )}
                    {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-[#313131]/80 flex flex-wrap gap-1.5">
                        {msg.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#0A0A0A] border border-[#313131] hover:border-[#E34510] font-mono-label text-[8.5px] text-[#BDBDBD] hover:text-[#E34510] transition-colors max-w-full"
                          >
                            <span className="truncate max-w-[165px]">{src.title}</span>
                            <ArrowUpRight className="w-2.5 h-2.5 shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && !hasActiveStreamingBubble && (
                <div className="flex justify-start">
                  <div className="px-3 py-2 bg-black border border-[#313131] font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#BDBDBD] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#E34510]" />
                    <span>
                      {searchingWeb
                        ? lang === 'vi'
                          ? 'ĐANG TRA GOOGLE...'
                          : 'SEARCHING GOOGLE...'
                        : lang === 'vi'
                        ? 'LUCAS-MINI ĐANG TRẢ LỜI...'
                        : 'ANSWERING...'}
                    </span>
                  </div>
                </div>
              )}

              {lastFailedPrompt && !loading && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt)}
                    className="font-mono-label text-[9.5px] uppercase tracking-[0.16em] text-[#E34510] hover:underline cursor-pointer"
                  >
                    {lang === 'vi' ? '↻ THỬ GỬI LẠI' : '↻ RETRY'}
                  </button>
                </div>
              )}

              {showQuickPrompts && (
                <div className="pt-1 flex flex-col gap-1.5">
                  <p className="font-mono-label text-[8.5px] uppercase tracking-[0.18em] text-[#666666]">
                    {lang === 'vi' ? 'GỢI Ý HỎI NHANH' : 'QUICK QUESTIONS'}
                  </p>
                  {QUICK_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-3 py-2 border border-[#313131] hover:border-[#E34510] bg-black/70 text-[11.5px] text-[#BDBDBD] hover:text-[#F3F4F6] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer input + Brief shortcut */}
            <div className="border-t border-[#313131] bg-black px-3 py-2.5 space-y-2">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={600}
                  disabled={loading}
                  placeholder={
                    lang === 'vi'
                      ? 'Hỏi về Lucas, báo giá, hoặc tra Google...'
                      : 'Ask about Lucas, quotes, or search...'
                  }
                  aria-label={lang === 'vi' ? 'Nhập câu hỏi cho Lucas-mini' : 'Ask Lucas-mini'}
                  className="flex-1 bg-[#050505] border border-[#313131] focus:border-[#E34510] outline-none px-3 py-2 text-[12.5px] text-[#F3F4F6] placeholder:text-[#666666] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label={lang === 'vi' ? 'Gửi tin nhắn' : 'Send message'}
                  className="w-9 h-9 bg-[#E34510] hover:bg-[#f25924] disabled:opacity-45 text-white inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="font-mono-label text-[8px] uppercase tracking-[0.14em] text-[#666666]">
                  {lang === 'vi' ? 'PORTFOLIO + TRA CỨU GOOGLE' : 'PORTFOLIO + GOOGLE SEARCH'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onGoContact()
                  }}
                  className="inline-flex items-center gap-1 font-mono-label text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#E34510] hover:underline cursor-pointer"
                >
                  <span>{lang === 'vi' ? 'GỬI BRIEF' : 'SEND BRIEF'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Mascot portrait trigger + friendly greeting speech bubble */}
      <div className="flex flex-col sm:flex-row items-end gap-1.5 sm:gap-2.5">
        <AnimatePresence>
          {showGreetingBubble && (
            <motion.div
              key="lucas-mini-bubble"
              data-testid="lucas-mini-bubble"
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.94 }}
              transition={{ duration: 0.25, ease: EASE_CINEMA }}
              className="relative sm:mb-3 max-w-[172px] sm:max-w-[244px] bg-[#050505]/95 border border-[#313131] hover:border-[#E34510] text-[#F3F4F6] shadow-[0_10px_28px_rgba(0,0,0,0.68)] backdrop-blur-md transition-colors"
            >
              <div className="flex items-start gap-1.5 sm:gap-2 pl-2.5 sm:pl-3 pr-1.5 sm:pr-2 py-1.5 sm:py-2.5">
                <button
                  type="button"
                  onClick={handleOpenChat}
                  className="text-left cursor-pointer focus-visible:outline-none"
                >
                  <span className="block font-mono-label text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.15em] text-[#E34510] mb-0.5">
                    LUCAS-MINI
                  </span>
                  <span className="block text-[10.5px] sm:text-[12.5px] leading-[1.38] sm:leading-[1.45] font-medium">
                    {lang === 'vi'
                      ? 'Xin chào, cần gì cứ hỏi tớ!'
                      : 'Hi there, ask me anything!'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBubbleDismissed(true)}
                  aria-label={lang === 'vi' ? 'Ẩn lời chào' : 'Dismiss greeting'}
                  className="w-4 h-4 sm:w-5 sm:h-5 inline-flex items-center justify-center text-[#666666] hover:text-[#E34510] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              {/* Crisp speech-bubble pointer toward waving mascot */}
              <span
                aria-hidden="true"
                className="lucas-mini-bubble-tail hidden sm:block absolute -right-[5px] bottom-4 w-2.5 h-2.5 bg-[#050505] border-t border-r border-[#313131] rotate-45"
              />
              <span
                aria-hidden="true"
                className="lucas-mini-bubble-tail sm:hidden absolute right-5 -bottom-[5px] w-2 h-2 bg-[#050505] border-r border-b border-[#313131] rotate-45"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimalist Waving Film-Robot Portrait Button */}
        <motion.button
          type="button"
          data-testid="lucas-mini-trigger"
          onClick={() => setOpen((prev) => !prev)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-expanded={open}
          aria-label={open ? 'Đóng trợ lý Lucas-mini' : 'Mở trợ lý AI Lucas-mini'}
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE_CINEMA }}
          className={`group relative flex flex-col items-center w-[56px] md:w-[86px] bg-[#050505]/95 border transition-all duration-200 shadow-[0_12px_34px_rgba(0,0,0,0.72)] backdrop-blur-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E34510] ${
            open
              ? 'border-[#E34510] text-[#F3F4F6]'
              : 'border-[#313131] hover:border-[#E34510] text-[#F3F4F6]'
          }`}
        >
          <div className="w-full pt-1 md:pt-1.5 px-1 pb-0.5 flex items-center justify-center">
            <LucasMiniMascot
              variant="portrait"
              excited={hovered || (!open && welcomeWave)}
              className="w-[46px] h-[42px] md:w-[76px] md:h-[68px]"
            />
          </div>
          <div
            className={`lucas-mini-caption w-full py-0.5 md:py-1 px-1 md:px-1.5 border-t transition-colors flex items-center justify-center gap-1.5 ${
              open
                ? 'bg-[#E34510] border-[#E34510] text-white'
                : 'bg-black/90 border-[#313131] group-hover:bg-[#E34510] group-hover:border-[#E34510] group-hover:text-white'
            }`}
          >
            <span className="font-mono-label text-[6.8px] md:text-[9px] font-bold uppercase tracking-[0.11em] md:tracking-[0.16em] whitespace-nowrap">
              {open ? (lang === 'vi' ? 'ĐÓNG' : 'CLOSE') : 'LUCAS-MINI'}
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  )
}

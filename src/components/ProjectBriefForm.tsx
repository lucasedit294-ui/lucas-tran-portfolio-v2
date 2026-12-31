import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, QrCode } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO } from '../data/site'
import {
  BUDGET_DEFAULT_M,
  BUDGET_MAX_M,
  BUDGET_MILESTONES,
  BUDGET_MIN_M,
  BUDGET_STEP_M,
  clampBudgetM,
  formatBudgetAmount,
  formatBudgetForEmail,
  getBudgetPercent,
  getBudgetTierLabel,
} from '../utils/budgetScale'
import {
  buildBriefSubject,
  buildBriefText,
  validateBriefPayload,
  type BriefPayload,
} from '../utils/briefFormat'
import type { BriefPrefill } from '../utils/projectCredits'
import { copyToClipboard } from '../utils/clipboard'

const DELIVERABLES = {
  vi: [
    'TVC / Viral Video',
    'Short-form (TikTok/Reels)',
    'Event Highlight',
    'Phim truyền hình',
    'Motion Key Visual',
    'Color Grading / Post',
  ],
  en: [
    'TVC / Viral Video',
    'Short-form (TikTok/Reels)',
    'Event Highlight',
    'TV / Film Production',
    'Motion Key Visual',
    'Color Grading / Post',
  ],
}

interface ProjectBriefFormProps {
  open: boolean
  onOpenZalo?: () => void
  initialPrefill?: BriefPrefill | null
}

export const ProjectBriefForm: React.FC<ProjectBriefFormProps> = ({
  open,
  onOpenZalo,
  initialPrefill,
}) => {
  const { lang } = usePreferences()
  const deliverables = DELIVERABLES[lang]

  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [contact, setContact] = useState('')
  const [selected, setSelected] = useState<string[]>(() => {
    const target = initialPrefill
      ? lang === 'vi'
        ? initialPrefill.deliverableVi
        : initialPrefill.deliverableEn
      : null
    return target ? [target] : ['TVC / Viral Video']
  })
  const [budgetM, setBudgetM] = useState<number>(() =>
    typeof initialPrefill?.budgetM === 'number'
      ? clampBudgetM(initialPrefill.budgetM)
      : BUDGET_DEFAULT_M
  )
  const [consultBudget, setConsultBudget] = useState(false)
  const [note, setNote] = useState(() =>
    initialPrefill ? (lang === 'vi' ? initialPrefill.noteVi : initialPrefill.noteEn) : ''
  )
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!initialPrefill) return
    const targetDeliverable =
      lang === 'vi' ? initialPrefill.deliverableVi : initialPrefill.deliverableEn
    if (targetDeliverable) {
      setSelected([targetDeliverable])
    }
    if (typeof initialPrefill.budgetM === 'number') {
      setConsultBudget(false)
      setBudgetM(clampBudgetM(initialPrefill.budgetM))
    }
    const targetNote = lang === 'vi' ? initialPrefill.noteVi : initialPrefill.noteEn
    if (targetNote) {
      setNote(targetNote)
    }
    setErrorMessage(null)
  }, [initialPrefill, lang])

  const budgetPercent = getBudgetPercent(budgetM)
  const formattedBudget = formatBudgetAmount(budgetM, lang)
  const tierLabel = getBudgetTierLabel(budgetM, lang)

  const handleSliderChange = (nextValue: number) => {
    setConsultBudget(false)
    setBudgetM(clampBudgetM(nextValue))
  }

  const toggleDeliverable = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    )
  }

  const getPayload = (): BriefPayload => ({
    name,
    brand,
    contact,
    deliverables: selected,
    budgetM,
    consultBudget,
    note,
    lang,
  })

  const validateOrWarn = (payload: BriefPayload): boolean => {
    const check = validateBriefPayload(payload)
    if (!check.valid) {
      setErrorMessage(
        lang === 'vi'
          ? 'Vui lòng điền Tên của bạn và Email hoặc Số điện thoại trước khi gửi hoặc sao chép brief.'
          : 'Please enter your name and email or phone number before sending or copying the brief.'
      )
      setStatusMessage(null)
      return false
    }
    setErrorMessage(null)
    return true
  }

  const handleCopyBrief = async () => {
    const payload = getPayload()
    if (!validateOrWarn(payload)) return

    const briefText = buildBriefText(payload)
    await copyToClipboard(briefText)
    setCopied(true)
    setStatusMessage(
      lang === 'vi'
        ? 'Đã copy nội dung brief! Bạn có thể dán thẳng vào Zalo hoặc Messenger để trao đổi ngay.'
        : 'Brief copied to clipboard! Paste it directly into Zalo, Messenger, or your email client.'
    )
    window.setTimeout(() => setCopied(false), 4500)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload = getPayload()
    if (!validateOrWarn(payload)) return

    const subjectText = buildBriefSubject(payload)
    const briefText = buildBriefText(payload)
    const webhookUrl = (import.meta.env.VITE_BRIEF_WEBHOOK_URL as string | undefined)?.trim()

    if (webhookUrl) {
      setSending(true)
      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            subject: subjectText,
            name: payload.name.trim(),
            brand: payload.brand.trim(),
            contact: payload.contact.trim(),
            deliverables: payload.deliverables.join(', '),
            budget: formatBudgetForEmail(payload.budgetM, payload.consultBudget, payload.lang),
            note: payload.note.trim(),
            message: briefText,
          }),
        })
        if (res.ok) {
          setSent(true)
          setStatusMessage(
            lang === 'vi'
              ? 'Brief đã được gửi trực tiếp tới Lucas Tran Productions! Mình sẽ phản hồi trong vòng 24h.'
              : 'Your brief has been sent directly to Lucas Tran Productions! Expect a reply within 24 hours.'
          )
          window.setTimeout(() => setSent(false), 5000)
          return
        }
      } catch {
        // Fallback smoothly to clipboard + mailto below
      } finally {
        setSending(false)
      }
    }

    await copyToClipboard(briefText)
    const subject = encodeURIComponent(subjectText)
    const body = encodeURIComponent(briefText)
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`
    setSent(true)
    setStatusMessage(
      lang === 'vi'
        ? 'Đã mở ứng dụng email và tự động copy sẵn nội dung brief. Nếu máy không mở Mail, hãy bấm Mở Zalo QR bên cạnh để dán gửi ngay.'
        : 'Email draft opened and brief copied as backup. If your device has no default mail app, use Zalo QR to paste and send instantly.'
    )
    window.setTimeout(() => setSent(false), 6000)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mt-10 pt-8 border-t border-[#313131] space-y-7">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510]">
                INTERACTIVE PROJECT BRIEF
              </p>
              <p className="font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#666666]">
                START THE PRODUCTION
              </p>
            </div>

            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666] mb-3">
                {lang === 'vi' ? '01 / HẠNG MỤC CẦN SẢN XUẤT' : '01 / DELIVERABLES'}
              </p>
              <div className="flex flex-wrap gap-2">
                {deliverables.map((item) => {
                  const active = selected.includes(item)
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleDeliverable(item)}
                      className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E34510] border-[#E34510] text-white'
                          : 'bg-transparent border-[#313131] text-[#BDBDBD] hover:border-[#F3F4F6] hover:text-[#F3F4F6]'
                      }`}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <label
                  htmlFor="brief-budget-slider"
                  className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666]"
                >
                  {lang === 'vi' ? '02 / NGÂN SÁCH DỰ KIẾN' : '02 / ESTIMATED BUDGET'}
                </label>
                <button
                  type="button"
                  aria-pressed={consultBudget}
                  onClick={() => setConsultBudget((prev) => !prev)}
                  className={`px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    consultBudget
                      ? 'bg-[#E34510] border-[#E34510] text-white'
                      : 'border-[#313131] text-[#666666] hover:border-[#F3F4F6] hover:text-[#F3F4F6]'
                  }`}
                >
                  {lang === 'vi' ? 'CẦN TƯ VẤN' : "LET'S DISCUSS"}
                </button>
              </div>

              <div className="border border-[#313131] bg-[#050505] px-4 py-4 sm:px-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4">
                  <span
                    data-testid="budget-readout"
                    className="font-mono-label text-[20px] sm:text-[22px] font-bold tracking-[0.04em] text-[#E34510] tabular-nums"
                  >
                    {consultBudget
                      ? lang === 'vi'
                        ? 'CẦN TƯ VẤN'
                        : "LET'S DISCUSS"
                      : formattedBudget}
                  </span>
                  <span
                    data-testid="budget-tier"
                    className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#BDBDBD]"
                  >
                    {consultBudget
                      ? lang === 'vi'
                        ? 'TRAO ĐỔI TRỰC TIẾP ĐỂ TỐI ƯU NGÂN SÁCH'
                        : 'DIRECT CONSULTATION TO TAILOR PRODUCTION SCOPE'
                      : tierLabel}
                  </span>
                </div>

                <div
                  className={`transition-opacity duration-200 ${
                    consultBudget ? 'opacity-40 hover:opacity-75' : 'opacity-100'
                  }`}
                >
                  <div className="relative h-8 flex items-center select-none">
                    <div className="relative w-full mx-2 h-[3px] bg-[#313131]">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#E34510] transition-[width] duration-75"
                        style={{ width: `${budgetPercent}%` }}
                      />
                      {BUDGET_MILESTONES.map((milestone) => {
                        const pct = getBudgetPercent(milestone.valueM)
                        const passed = !consultBudget && budgetM >= milestone.valueM
                        return (
                          <span
                            key={milestone.valueM}
                            aria-hidden="true"
                            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[2px] h-2.5 transition-colors ${
                              passed ? 'bg-[#E34510]' : 'bg-[#4A4A4A]'
                            }`}
                            style={{ left: `${pct}%` }}
                          />
                        )
                      })}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-6 bg-[#E34510] border border-white/80 shadow-[0_0_12px_rgba(227,69,16,0.45)] flex items-center justify-center transition-[left] duration-75"
                        style={{ left: `${budgetPercent}%` }}
                      >
                        <span className="w-[1.5px] h-2.5 bg-white" />
                      </div>
                    </div>

                    <input
                      id="brief-budget-slider"
                      type="range"
                      min={BUDGET_MIN_M}
                      max={BUDGET_MAX_M}
                      step={BUDGET_STEP_M}
                      value={budgetM}
                      aria-label={
                        lang === 'vi'
                          ? 'Thanh kéo ngân sách dự kiến'
                          : 'Estimated budget slider'
                      }
                      aria-valuetext={
                        consultBudget
                          ? lang === 'vi'
                            ? 'Cần tư vấn'
                            : "Let's discuss"
                          : formattedBudget
                      }
                      onPointerDown={() => {
                        if (consultBudget) setConsultBudget(false)
                      }}
                      onChange={(e) => handleSliderChange(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                  </div>

                  <div className="relative h-5 mt-1.5 mx-2">
                    {BUDGET_MILESTONES.map((milestone, idx) => {
                      const pct = getBudgetPercent(milestone.valueM)
                      const isCurrent = !consultBudget && budgetM === milestone.valueM
                      const alignClass =
                        idx === 0
                          ? 'translate-x-0 text-left'
                          : idx === BUDGET_MILESTONES.length - 1
                            ? '-translate-x-full text-right'
                            : '-translate-x-1/2 text-center'
                      return (
                        <button
                          key={milestone.valueM}
                          type="button"
                          onClick={() => handleSliderChange(milestone.valueM)}
                          style={{ left: `${pct}%` }}
                          className={`absolute top-0 ${alignClass} font-mono-label text-[9px] uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                            isCurrent
                              ? 'text-[#E34510] font-bold'
                              : 'text-[#666666] hover:text-[#F3F4F6]'
                          }`}
                        >
                          {milestone.label[lang]}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <label className="block">
                <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#666666]">
                  {lang === 'vi' ? 'TÊN CỦA BẠN *' : 'YOUR NAME *'}
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder={lang === 'vi' ? 'Minh Anh' : 'Alex Nguyen'}
                  className="mt-1.5 w-full bg-transparent border-b border-[#313131] focus:border-[#E34510] outline-none py-2 text-[14px] text-[#F3F4F6] placeholder:text-[#555555]"
                />
              </label>
              <label className="block">
                <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#666666]">
                  {lang === 'vi' ? 'THƯƠNG HIỆU / AGENCY' : 'BRAND / AGENCY'}
                </span>
                <input
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="Brand name"
                  className="mt-1.5 w-full bg-transparent border-b border-[#313131] focus:border-[#E34510] outline-none py-2 text-[14px] text-[#F3F4F6] placeholder:text-[#555555]"
                />
              </label>
              <label className="block">
                <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#666666]">
                  {lang === 'vi' ? 'EMAIL HOẶC SĐT *' : 'EMAIL OR PHONE *'}
                </span>
                <input
                  required
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder="09xx / email"
                  className="mt-1.5 w-full bg-transparent border-b border-[#313131] focus:border-[#E34510] outline-none py-2 text-[14px] text-[#F3F4F6] placeholder:text-[#555555]"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#666666]">
                {lang === 'vi' ? 'MÔ TẢ NGẮN & TIMELINE' : 'PROJECT NOTES & TIMELINE'}
              </span>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  lang === 'vi'
                    ? 'VD: Cần quay dựng TVC 30s + 3 cutdown dọc, deadline cuối tháng...'
                    : 'e.g. 30s TVC + 3 vertical cutdowns, deadline end of month...'
                }
                className="mt-1.5 w-full bg-transparent border-b border-[#313131] focus:border-[#E34510] outline-none py-2 text-[14px] text-[#F3F4F6] placeholder:text-[#555555] resize-none"
              />
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="border border-[#E34510] bg-[#E34510]/10 px-4 py-3 font-mono-label text-[11px] leading-relaxed text-[#F3F4F6]"
              >
                {errorMessage}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] disabled:opacity-60 text-white px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                {sending ? (
                  <span>{lang === 'vi' ? 'ĐANG GỬI BRIEF...' : 'SENDING BRIEF...'}</span>
                ) : sent ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'vi' ? 'ĐÃ GỬI & SAO CHÉP BRIEF' : 'BRIEF SENT & COPIED'}</span>
                  </>
                ) : (
                  <>
                    <span>{lang === 'vi' ? 'GỬI BRIEF NGAY' : 'SEND BRIEF NOW'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className={`inline-flex items-center gap-2 border px-5 py-3 font-mono-label text-[11px] font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                  copied
                    ? 'border-[#E34510] bg-[#E34510]/15 text-[#E34510]'
                    : 'border-[#313131] bg-[#050505] text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510]'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copied
                    ? lang === 'vi'
                      ? 'ĐÃ COPY BRIEF'
                      : 'BRIEF COPIED'
                    : lang === 'vi'
                      ? 'COPY BRIEF (GỬI ZALO)'
                      : 'COPY BRIEF (FOR ZALO)'}
                </span>
              </button>

              <span className="font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#666666]">
                {lang === 'vi'
                  ? `Email trực tiếp ${SITE_INFO.email} hoặc copy dán qua Zalo`
                  : `Direct to ${SITE_INFO.email} or copy & paste to Zalo`}
              </span>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="border border-[#313131] border-l-2 border-l-[#E34510] bg-[#050505] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <p className="text-[12.5px] leading-relaxed text-[#F3F4F6]">{statusMessage}</p>
                {onOpenZalo && (
                  <button
                    type="button"
                    onClick={onOpenZalo}
                    className="inline-flex items-center gap-1.5 border border-[#E34510] bg-[#E34510]/10 hover:bg-[#E34510] text-[#F3F4F6] hover:text-white px-3.5 py-2 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer shrink-0"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'MỞ ZALO QR' : 'OPEN ZALO QR'}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO } from '../data/site'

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

const BUDGETS = {
  vi: ['< 20M VND', '20M – 50M VND', '50M – 150M VND', '150M+ VND', 'Cần tư vấn'],
  en: ['< $1K', '$1K – $2K', '$2K – $6K', '$6K+', 'Let’s discuss'],
}

interface ProjectBriefFormProps {
  open: boolean
}

export const ProjectBriefForm: React.FC<ProjectBriefFormProps> = ({ open }) => {
  const { lang } = usePreferences()
  const deliverables = DELIVERABLES[lang]
  const budgets = BUDGETS[lang]

  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [contact, setContact] = useState('')
  const [selected, setSelected] = useState<string[]>(['TVC / Viral Video'])
  const [budget, setBudget] = useState(BUDGETS.vi[1])
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(false)

  const toggleDeliverable = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[PROJECT BRIEF] ${brand || name || 'New Inquiry'} — ${selected.join(', ') || 'Production'}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${name || '-'}`,
        `Brand / Agency: ${brand || '-'}`,
        `Email / Phone: ${contact || '-'}`,
        `Deliverables: ${selected.join(', ') || '-'}`,
        `Estimated Budget: ${budget}`,
        ``,
        `Notes / Timeline:`,
        note || '-',
      ].join('\n')
    )
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`
    setSent(true)
    window.setTimeout(() => setSent(false), 4500)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.form
          onSubmit={handleSubmit}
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
              <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666] mb-3">
                {lang === 'vi' ? '02 / NGÂN SÁCH DỰ KIẾN' : '02 / ESTIMATED BUDGET'}
              </p>
              <div className="flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      budget === b
                        ? 'border-[#E34510] text-[#E34510]'
                        : 'border-[#313131] text-[#666666] hover:text-[#F3F4F6]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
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
                  onChange={(e) => setName(e.target.value)}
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
                  onChange={(e) => setContact(e.target.value)}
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
                rows={2}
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

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'vi' ? 'ĐÃ MỞ EMAIL BRIEF' : 'EMAIL DRAFT OPENED'}</span>
                  </>
                ) : (
                  <>
                    <span>{lang === 'vi' ? 'GỬI BRIEF NGAY' : 'LET IT THROUGH'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
              <span className="font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#666666]">
                {lang === 'vi'
                  ? `Sẽ mở ứng dụng email gửi trực tiếp tới ${SITE_INFO.email}`
                  : `Opens your email client addressed to ${SITE_INFO.email}`}
              </span>
            </div>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

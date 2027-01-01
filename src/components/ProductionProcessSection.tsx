import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { BRAND_LOGOS } from '../data/site'
import { SELECTED_WORKS } from '../data/projects'
import { TEAM_MEMBERS } from '../data/team'
import type { BriefPrefill } from '../utils/projectCredits'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface ProductionProcessSectionProps {
  onSelectBriefPrefill: (prefill: BriefPrefill) => void
  onOpenContact: () => void
}

interface ScopeTier {
  id: string
  num: string
  name: { vi: string; en: string }
  turnaround: { vi: string; en: string }
  budgetRange: { vi: string; en: string }
  summary: { vi: string; en: string }
  includes: { vi: string[]; en: string[] }
  prefill: BriefPrefill
  featured?: boolean
}

const SCOPE_TIERS: ScopeTier[] = [
  {
    id: 'social-sprint',
    num: '01',
    name: { vi: 'Gói Video Ngắn & Reels', en: 'Social & Reels Sprint' },
    turnaround: { vi: '3 – 5 ngày bàn giao', en: '3 – 5 day turnaround' },
    budgetRange: { vi: '15 – 35 triệu', en: '$600 – $1.4K' },
    summary: {
      vi: 'Tối ưu cho thương hiệu cần chuỗi video dọc TikTok, Reels & Shorts chuẩn nhịp giữ chân 3 giây đầu.',
      en: 'Built for brands launching hook-first TikTok, Instagram Reels, and YouTube Shorts campaigns.',
    },
    includes: {
      vi: [
        'Quay Sony FX3 + đèn studio cơ động',
        '3 – 6 video dọc 9:16 + chữ chuyển động bắt mắt',
        'Chỉnh màu thương mại & bản master sạch âm thanh',
      ],
      en: [
        'Sony FX3 capture + mobile studio lighting',
        '3 – 6 vertical 9:16 cuts + kinetic titles',
        'Commercial color grade & clean audio mix',
      ],
    },
    prefill: {
      deliverableVi: 'Short-form (TikTok/Reels)',
      deliverableEn: 'Short-form (TikTok/Reels)',
      budgetM: 25,
      noteVi: 'Quan tâm gói Social & Reels Sprint (3–6 video dọc 9:16). Mong nhận đề xuất lịch quay và báo giá chi tiết.',
      noteEn: 'Interested in the Social & Reels Sprint package (3–6 vertical 9:16 cuts). Please share availability and estimate.',
    },
  },
  {
    id: 'tvc-brand-film',
    num: '02',
    name: { vi: 'TVC & Phim Thương Hiệu Trọn Gói', en: 'TVC & Brand Film Full-Crew' },
    turnaround: { vi: '7 – 14 ngày trọn gói', en: '7 – 14 day full delivery' },
    budgetRange: { vi: '50 – 150+ triệu', en: '$2K – $6K+' },
    summary: {
      vi: 'Đội ngũ sản xuất trọn gói cho thương hiệu & agency: từ Đạo diễn, DOP, Ánh sáng đến dựng phim và Color Grading.',
      en: 'Full production-house crew for agencies and brands — from Director, DOP & Gaffer to Offline/Online edit and color.',
    },
    includes: {
      vi: [
        'Đề xuất ý tưởng hình ảnh + kịch bản phân cảnh trước ngày quay',
        'Đủ ekip anhemShoot: Đạo diễn, DOP, trưởng ánh sáng',
        'Bản Master 4K 16:9 + bản cắt dọc 9:16 / 1:1',
      ],
      en: [
        'Director’s visual treatment + locked shotlist',
        'Full anhemShoot crew: Director, DOP, Head Gaffer',
        '4K 16:9 master + 9:16 / 1:1 social cutdowns',
      ],
    },
    prefill: {
      deliverableVi: 'TVC / Viral Video',
      deliverableEn: 'TVC / Viral Video',
      budgetM: 90,
      noteVi: 'Quan tâm gói TVC & Brand Film Full-Crew. Mình cần nhận treatment sơ bộ, breakdown hạng mục và khung báo giá.',
      noteEn: 'Interested in the TVC & Brand Film Full-Crew package. Looking for an initial treatment, scope breakdown, and quote.',
    },
    featured: true,
  },
  {
    id: 'event-live',
    num: '03',
    name: { vi: 'Event Recap & Sân Khấu Trực Tiếp', en: 'Event Recap & Live Stage' },
    turnaround: { vi: 'Trả file trong ngày / 48 giờ', en: 'Same-day / 48h delivery' },
    budgetRange: { vi: '25 – 80 triệu', en: '$1K – $3.2K' },
    summary: {
      vi: 'Ghi hình sự kiện doanh nghiệp, đêm nhạc, kích hoạt thương hiệu và trả video tốc độ cao kịp nhịp truyền thông.',
      en: 'Multi-camera capture for corporate summits, concerts, and activations with fast-turnaround PR delivery.',
    },
    includes: {
      vi: [
        'Đa máy quay 4K + thu âm trực tiếp từ bàn trộn âm thanh',
        'Video tóm tắt nhanh trong ngày cho báo chí & mạng xã hội',
        'Phim tổng kết chính thức + tùy chọn chụp ảnh sự kiện',
      ],
      en: [
        'Multi-camera 4K capture + direct board audio',
        'Same-day highlight teaser for press & social',
        'Official aftermovie + optional stills coverage',
      ],
    },
    prefill: {
      deliverableVi: 'Event Highlight',
      deliverableEn: 'Event Highlight',
      budgetM: 45,
      noteVi: 'Quan tâm gói Event Recap & Live Stage (quay đa máy + trả highlight nhanh). Mình muốn kiểm tra lịch trống của ekip.',
      noteEn: 'Interested in Event Recap & Live Stage coverage (multi-cam + fast highlight). Checking crew availability.',
    },
  },
]

const PROCESS_STEPS = [
  {
    num: '01',
    title: { vi: 'Brief & Ý tưởng', en: 'Brief & Treatment' },
    detail: {
      vi: 'Tiếp nhận mục tiêu chiến dịch, đề xuất hướng kể chuyện, bảng định hướng hình ảnh và báo giá minh bạch trong 24 giờ.',
      en: 'Align on campaign goals, visual moodboard, narrative rhythm, and transparent cost breakdown within 24 hours.',
    },
  },
  {
    num: '02',
    title: { vi: 'Tiền kỳ & Ekip', en: 'Pre-Production' },
    detail: {
      vi: 'Khóa kịch bản phân cảnh (shotlist), khảo sát bối cảnh, thiết lập ánh sáng và điều phối đúng nhân sự anhemShoot.',
      en: 'Lock shotlists, location recce, lighting plots, and assign the exact anhemShoot specialists for set day.',
    },
  },
  {
    num: '03',
    title: { vi: 'Ghi hình Phim trường', en: 'Production Shoot' },
    detail: {
      vi: 'Vận hành Sony Cinema FX3, hệ đèn Amaran/Nanlite và giám sát khung hình trực tiếp cùng khách hàng trên monitor.',
      en: 'Run Sony Cinema FX3 rigs, Amaran/Nanlite lighting, and live client monitor review to nail every take on schedule.',
    },
  },
  {
    num: '04',
    title: { vi: 'Hậu kỳ & Bàn giao', en: 'Post & Master Delivery' },
    detail: {
      vi: 'Dựng Offline chặt nhịp, Motion Graphics, thiết kế âm thanh, Color Grading và xuất đủ tỉ lệ phát sóng & social.',
      en: 'Tight offline assembly, motion design, sound mix, commercial color grade, and multi-aspect final master exports.',
    },
  },
]

interface AnimatedProofMetricProps {
  target: number
  suffix?: string
  padZero?: boolean
  duration?: number
  delayMs?: number
}

const AnimatedProofMetric: React.FC<AnimatedProofMetricProps> = ({
  target,
  suffix = '',
  padZero = false,
  duration = 1450,
  delayMs = 0,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const [displayVal, setDisplayVal] = useState(0)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    if (!inView) return
    let rafId = 0
    let timeoutId = 0

    const run = () => {
      let startTime: number | null = null
      const tick = (now: number) => {
        if (startTime === null) startTime = now
        const progress = Math.max(0, Math.min((now - startTime) / duration, 1))
        const eased = 1 - Math.pow(1 - progress, 4)
        const next = Math.max(0, Math.min(target, Math.round(eased * target)))
        setDisplayVal(next)
        if (progress < 1) {
          rafId = requestAnimationFrame(tick)
        } else {
          setDisplayVal(target)
          setSettled(true)
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    if (delayMs > 0) {
      timeoutId = window.setTimeout(run, delayMs)
    } else {
      run()
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [inView, target, duration, delayMs])

  const formatted = padZero ? String(displayVal).padStart(2, '0') : String(displayVal)

  return (
    <span
      ref={ref}
      data-settled={settled ? 'true' : 'false'}
      className={`text-[26px] sm:text-[42px] md:text-[48px] font-bold tracking-[-0.03em] leading-none tabular-nums transition-colors duration-300 ${
        settled ? 'text-[#F3F4F6]' : 'text-[#E34510]'
      }`}
    >
      {formatted}
      {suffix && (
        <span className={settled ? 'text-[#E34510]' : 'text-[#E34510]/80'}>{suffix}</span>
      )}
    </span>
  )
}

/**
 * 1820 Productions-inspired Agency Proof, Production Workflow & Scope Selector
 * Bridges brand credibility directly into a pre-filled Project Brief.
 */
export const ProductionProcessSection: React.FC<ProductionProcessSectionProps> = ({
  onSelectBriefPrefill,
  onOpenContact,
}) => {
  const { lang } = usePreferences()

  const proofMetrics = [
    {
      target: SELECTED_WORKS.length,
      suffix: '+',
      padZero: false,
      duration: 1500,
      delayMs: 0,
      label: lang === 'vi' ? 'Dự án Video phát hành' : 'Published Video Works',
    },
    {
      target: BRAND_LOGOS.length,
      suffix: '+',
      padZero: false,
      duration: 1350,
      delayMs: 90,
      label: lang === 'vi' ? 'Thương hiệu & Agency hợp tác' : 'Brands & Agencies Served',
    },
    {
      target: TEAM_MEMBERS.length,
      suffix: '',
      padZero: true,
      duration: 1200,
      delayMs: 180,
      label: lang === 'vi' ? 'Nhân sự ekip anhemShoot' : 'In-House Saigon Crew',
    },
    {
      target: 24,
      suffix: 'H',
      padZero: false,
      duration: 1400,
      delayMs: 260,
      label: lang === 'vi' ? 'Phản hồi Brief & Báo giá' : 'Brief & Estimate SLA',
    },
  ]

  return (
    <section
      id="agency-process"
      data-testid="agency-process-section"
      className="scroll-mt-[96px] md:scroll-mt-[84px] px-3.5 sm:px-4 md:px-10 py-10 md:py-28 max-w-[1440px] mx-auto"
    >
      {/* Quantitative Proof Bar (Adjacent to Brand Marquee) */}
      <div
        data-testid="brand-proof-counters"
        className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#313131] mb-10 md:mb-24"
      >
        {proofMetrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={`py-4 px-3.5 sm:py-8 sm:px-6 flex flex-col gap-1 sm:gap-1.5 border-[#313131] ${
              idx % 2 === 0 ? 'border-r lg:border-r' : ''
            } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
              idx < 3 ? 'lg:border-r' : 'lg:border-r-0'
            }`}
          >
            <AnimatedProofMetric
              target={metric.target}
              suffix={metric.suffix}
              padZero={metric.padZero}
              duration={metric.duration}
              delayMs={metric.delayMs}
            />
            <span className="font-mono-label text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] text-[#BDBDBD]">
              {metric.label}
            </span>
          </div>
        ))}
      </div>

      {/* Header + 4-Step Agency Pipeline */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 md:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_CINEMA }}
        >
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#E34510] mb-1.5 sm:mb-2.5">
            {lang === 'vi' ? 'QUY TRÌNH SẢN XUẤT CHUẨN AGENCY' : 'AGENCY PRODUCTION PIPELINE'}
          </p>
          <h2 className="text-[26px] sm:text-[44px] md:text-[54px] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F3F4F6] max-w-2xl">
            {lang === 'vi' ? (
              <>
                TỪ BRIEF ĐẾN <span className="text-[#E34510]">MASTER</span> KHÔNG LỆCH NHỊP
              </>
            ) : (
              <>
                FROM BRIEF TO <span className="text-[#E34510]">FINAL MASTER</span>
              </>
            )}
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-4 sm:px-6 py-2.5 sm:py-3.5 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] transition-colors cursor-pointer shrink-0 self-start lg:self-end whitespace-nowrap"
        >
          <span>
            {lang === 'vi' ? 'NHẬN BÁO GIÁ TRONG 24H' : 'REQUEST QUOTE IN 24H'}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* 4-Step Hairline Timeline — Crisp 2x2 miniature desktop grid on mobile, 4-col on desktop */}
      <div
        data-testid="process-steps-grid"
        className="grid grid-cols-2 lg:grid-cols-4 border border-[#313131] bg-[#050505]/70 mb-10 md:mb-20"
      >
        {PROCESS_STEPS.map((step, idx) => (
          <div
            key={step.num}
            className={`p-3.5 sm:p-6 flex flex-col gap-1.5 sm:gap-3 border-[#313131] ${
              idx % 2 === 0 ? 'border-r lg:border-r' : ''
            } ${idx < 2 ? 'border-b lg:border-b-0' : ''} ${
              idx < 3 ? 'lg:border-r' : 'lg:border-r-0'
            }`}
          >
            <span className="font-mono-label text-[10px] sm:text-[11px] font-bold text-[#E34510] tabular-nums">
              {step.num}.
            </span>
            <h3 className="text-[13.5px] sm:text-[18px] font-bold leading-snug tracking-[-0.01em] text-[#F3F4F6]">
              {step.title[lang]}
            </h3>
            <p className="text-[11.5px] sm:text-[13.5px] leading-[1.55] sm:leading-[1.65] text-[#BDBDBD]">
              {step.detail[lang]}
            </p>
          </div>
        ))}
      </div>

      {/* 3 Clickable Production Scope Cards (Horizontal snap-scroll with peek on mobile, 3-col grid on desktop) */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2 mb-4 sm:mb-6">
        <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#BDBDBD]">
          {lang === 'vi'
            ? 'GÓI QUY MÔ SẢN XUẤT · CHỌN ĐỂ ĐIỀN NHANH BRIEF'
            : 'TYPICAL PRODUCTION SCOPES · SELECT TO PRE-FILL BRIEF'}
        </p>
        <p className="font-mono-label text-[9px] sm:text-[10px] tracking-[0.14em] text-[#E34510] lg:text-[#666666]">
          <span className="lg:hidden">
            {lang === 'vi' ? 'VUỐT NGANG XEM 3 GÓI →' : 'SWIPE FOR ALL 3 PACKAGES →'}
          </span>
          <span className="hidden lg:inline">
            {lang === 'vi' ? 'Linh hoạt tùy biến theo kịch bản' : 'Flexible to custom campaign scripts'}
          </span>
        </p>
      </div>

      <div
        data-testid="scope-tiers-grid"
        className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 lg:gap-4 pb-2 lg:pb-0 -mx-3.5 px-3.5 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 no-scrollbar"
      >
        {SCOPE_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`w-[80vw] max-w-[300px] lg:w-auto lg:max-w-none shrink-0 snap-start flex flex-col justify-between p-4 sm:p-6 border transition-colors bg-[#050505] ${
              tier.featured
                ? 'border-[#E34510]'
                : 'border-[#313131] hover:border-[#BDBDBD]/70'
            }`}
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 pb-3 sm:pb-4 border-b border-[#313131]/80 mb-3.5 sm:mb-5">
                <span className="font-mono-label text-[9.5px] sm:text-[11px] font-bold text-[#E34510] tabular-nums truncate">
                  {tier.num} / {tier.turnaround[lang]}
                </span>
                <span className="font-mono-label text-[9.5px] sm:text-[11px] font-bold text-[#F3F4F6] tabular-nums shrink-0">
                  {tier.budgetRange[lang]}
                </span>
              </div>

              <h3 className="text-[17px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#F3F4F6] mb-2 sm:mb-2.5">
                {tier.name[lang]}
              </h3>
              <p className="text-[12px] sm:text-[13.5px] leading-[1.55] sm:leading-[1.65] text-[#BDBDBD] mb-3.5 sm:mb-5">
                {tier.summary[lang]}
              </p>

              <ul className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-7 border-t border-[#313131]/60 pt-3 sm:pt-4">
                {tier.includes[lang].map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-[11.5px] sm:text-[13px] leading-snug text-[#F3F4F6]/90"
                  >
                    <span className="text-[#E34510] font-mono-label text-[10px] sm:text-[11px] mt-0.5 shrink-0">
                      —
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectBriefPrefill(tier.prefill)}
              className={`w-full inline-flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 font-mono-label text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-colors cursor-pointer ${
                tier.featured
                  ? 'bg-[#E34510] hover:bg-[#f25924] text-white'
                  : 'border border-[#313131] hover:border-[#E34510] text-[#F3F4F6] hover:text-[#E34510]'
              }`}
            >
              <span>
                {lang === 'vi' ? 'CHỌN QUY MÔ NÀY' : 'SELECT THIS SCOPE'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

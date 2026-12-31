import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, QrCode } from 'lucide-react'
import { DotExpertiseIcon } from '../components/DotIcons'
import { usePreferences } from '../context/PreferencesContext'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface Capability {
  id: string
  num: string
  iconId: 'video' | 'graphic' | 'strategy' | 'photo'
  title: { vi: string; en: string }
  tagline: { vi: string; en: string }
  summary: { vi: string; en: string }
  deliverables: { vi: string[]; en: string[] }
  workflow: { vi: string[]; en: string[] }
  portfolioType: 'video' | 'photo'
}

const CAPABILITIES: Capability[] = [
  {
    id: 'exp-video',
    num: '01',
    iconId: 'video',
    title: {
      vi: 'Sản Xuất Video & TVC',
      en: 'Video & TVC Production',
    },
    tagline: {
      vi: 'TVC · BRAND FILM · CORPORATE · LIVE · RECAP',
      en: 'TVC · BRAND FILM · CORPORATE · LIVE · RECAP',
    },
    summary: {
      vi: 'Trực tiếp quay, dựng và hoàn thiện màu/âm thanh cho quảng cáo thương mại, phim giới thiệu doanh nghiệp, sân khấu ca nhạc và highlight sự kiện quy mô lớn.',
      en: 'End-to-end shooting, editing, color grading, and sound mixing for commercials, corporate profiles, live performances, and high-energy event recaps.',
    },
    deliverables: {
      vi: [
        'TVC quảng cáo & Brand Film chuẩn 4K',
        'Recap sự kiện, hội nghị, giải chạy & đêm nhạc',
        'Dựng Live Performance đa góc máy',
        'Color Grading & Sound Mixing (-14 LUFS)',
      ],
      en: [
        '4K TVCs & Commercial Brand Films',
        'Event, Conference, Marathon & Concert Recaps',
        'Multi-cam Live Performance Editing',
        'Color Grading & -14 LUFS Sound Mastering',
      ],
    },
    workflow: {
      vi: [
        'Nhận brief, kịch bản & shotlist thực tế',
        'Tác nghiệp quay hình Sony FX3 / đa máy',
        'Dựng rough-cut, chỉnh màu, âm thanh & bàn giao',
      ],
      en: [
        'Brief alignment, script & shotlist planning',
        'On-set Sony FX3 / multi-camera capture',
        'Rough-cut, color, audio mix & final delivery',
      ],
    },
    portfolioType: 'video',
  },
  {
    id: 'exp-short',
    num: '02',
    iconId: 'video',
    title: {
      vi: 'Short-Form Video (9:16)',
      en: 'Short-Form Video (9:16)',
    },
    tagline: {
      vi: 'TIKTOK · INSTAGRAM REELS · YOUTUBE SHORTS',
      en: 'TIKTOK · INSTAGRAM REELS · YOUTUBE SHORTS',
    },
    summary: {
      vi: 'Sản xuất chuỗi video dọc nhịp nhanh với hook 3 giây đầu sắc bén, phụ đề gọn rõ vùng an toàn và tối ưu tỷ lệ xem hết cho thương hiệu, bác sĩ, spa & sự kiện.',
      en: 'Retention-focused vertical video series engineered with sharp 3-second hooks, safe-zone dynamic captions, and crisp mobile audio for brands, clinics, and events.',
    },
    deliverables: {
      vi: [
        'Chuỗi Reels / TikTok / Shorts hàng tháng',
        'Thiết kế Hook, nhịp cắt Pattern Interrupt & SFX',
        'Phụ đề động thương hiệu chuẩn Safe Zone',
        'Cover/thumbnail dọc tối ưu click',
      ],
      en: [
        'Monthly Reels / TikTok / Shorts batches',
        'Hook scripting, pattern interrupts & SFX pacing',
        'Branded Safe-Zone dynamic subtitles',
        'Vertical thumbnails tuned for CTR',
      ],
    },
    workflow: {
      vi: [
        'Chốt tuyến nội dung & cấu trúc Hook',
        'Quay gộp theo batch tiết kiệm chi phí',
        'Dựng nhanh 24–72h & tối ưu bản đăng',
      ],
      en: [
        'Content pillar & hook scripting',
        'Efficient batch shooting sessions',
        '24–72h fast editing & platform exports',
      ],
    },
    portfolioType: 'video',
  },
  {
    id: 'exp-film',
    num: '03',
    iconId: 'strategy',
    title: {
      vi: 'Sản Xuất Phim & Hậu Kỳ',
      en: 'Film Production & Post',
    },
    tagline: {
      vi: 'TRỢ LÝ ĐẠO DIỄN · QUAY PHIM · BIÊN TẬP · POSTER · OST',
      en: 'ASSISTANT DIRECTOR · CAMERA · EDITING · POSTER · OST',
    },
    summary: {
      vi: 'Đồng hành đa vai trò trong các dự án phim truyền hình, sitcom Tết và web drama (TodayTV, YouTV, MyTV) — từ hiện trường đến khâu hậu kỳ và ấn phẩm truyền thông.',
      en: 'Multi-role hands-on contributor across TV dramas, holiday sitcoms, and web series — bridging on-set direction support, cinematography, editing, key art, and music.',
    },
    deliverables: {
      vi: [
        'Trợ lý đạo diễn & điều phối hiện trường',
        'Quay phim (Camera Operator) ánh sáng điện ảnh',
        'Biên tập, dựng nhịp kể chuyện & chỉnh màu',
        'Thiết kế Poster Key Art & hỗ trợ nhạc phim (OST)',
      ],
      en: [
        'Assistant directing & on-set coordination',
        'Cinematic camera operation & lighting',
        'Narrative editing, pacing & color grading',
        'Key Art Poster design & soundtrack support',
      ],
    },
    workflow: {
      vi: [
        'Phân tích kịch bản, lịch quay & breakdown cảnh',
        'Phối hợp sản xuất & quay trực tiếp trên set',
        'Hậu kỳ hoàn chỉnh, duyệt master & Key Art',
      ],
      en: [
        'Script breakdown & shooting schedule',
        'On-set collaboration & camera execution',
        'Post-production finishing, mastering & posters',
      ],
    },
    portfolioType: 'video',
  },
  {
    id: 'exp-photo',
    num: '04',
    iconId: 'photo',
    title: {
      vi: 'Chụp Ảnh Studio & Sự Kiện',
      en: 'Studio & Event Photography',
    },
    tagline: {
      vi: 'BRANDING · EDITORIAL · EVENT · F&B',
      en: 'BRANDING · EDITORIAL · EVENT · F&B',
    },
    summary: {
      vi: 'Ghi lại trọn vẹn thần thái thương hiệu, không khí sự kiện, món ăn F&B và bộ ảnh editorial chuyên nghiệp với hệ thống Sony full-frame & đèn studio Amaran/Nanlite.',
      en: 'Commercial branding, editorial portraits, food & beverage styling, and live event coverage shot on Sony full-frame systems with continuous studio lighting.',
    },
    deliverables: {
      vi: [
        'Chụp sự kiện, hội nghị, gala & lễ khai trương',
        'Ảnh Lookbook, Branding & Editorial chân dung',
        'Food & Beverage Styling cho nhà hàng / café',
        'Retouch & giao ảnh chọn lọc tốc độ nhanh',
      ],
      en: [
        'Corporate events, galas & grand openings',
        'Branding, lookbook & editorial portraits',
        'Food & beverage commercial shoots',
        'Color grading, retouching & rapid delivery',
      ],
    },
    workflow: {
      vi: [
        'Xác định concept, moodboard & lighting',
        'Tác nghiệp chụp RAW chọn lọc góc đắt giá',
        'Lọc ảnh, chỉnh màu đồng bộ & bàn giao Drive',
      ],
      en: [
        'Concept, moodboard & lighting plan',
        'RAW coverage with sharp framing discipline',
        'Curation, cohesive color & cloud delivery',
      ],
    },
    portfolioType: 'photo',
  },
  {
    id: 'exp-led',
    num: '05',
    iconId: 'graphic',
    title: {
      vi: 'Motion Visual LED & Đồ Hoạ',
      en: 'Stage Visual LED & Design',
    },
    tagline: {
      vi: 'VISUAL LED 4K · KEY VISUAL · POSTER',
      en: '4K LED WALL · KEY VISUAL · POSTERS',
    },
    summary: {
      vi: 'Thiết kế hệ thống Key Visual chuyển động đúng pixel map màn hình LED sân khấu (kể cả tỷ lệ siêu rộng), đảm bảo lên máy quay không cháy sáng, sắc nét và hoành tráng.',
      en: 'Custom-mapped stage LED motion graphics, seamless keynote loops, award bumpers, and campaign key visuals engineered to look crisp both live and on camera.',
    },
    deliverables: {
      vi: [
        'Visual LED sân khấu chuẩn Pixel Map / 4K',
        'Bumper mở màn 10–15s, vinh danh & tri ân BGK',
        'File Loop nền tĩnh/chậm tối ưu ánh sáng quay phim',
        'Key Visual sự kiện & Poster phim thương mại',
      ],
      en: [
        'Custom pixel-mapped 4K stage LED visuals',
        'High-impact 10–15s walk-on & award bumpers',
        'Camera-friendly seamless backdrop loops',
        'Event key visuals & commercial posters',
      ],
    },
    workflow: {
      vi: [
        'Nhận kích thước pixel map & Run-of-Show',
        'Thiết kế KV + dựng motion After Effects',
        'Test thử màu, độ sáng & xuất chuẩn Resolume/MP4',
      ],
      en: [
        'Collect AV pixel map & Run-of-Show cues',
        'Key visual design & After Effects motion',
        'Brightness check & Resolume/MP4 master delivery',
      ],
    },
    portfolioType: 'video',
  },
  {
    id: 'exp-live',
    num: '06',
    iconId: 'strategy',
    title: {
      vi: 'Livestream & Chiến Lược Nội Dung',
      en: 'Livestream & Content Strategy',
    },
    tagline: {
      vi: 'MULTI-CAM LIVE · TALKSHOW · CONTENT PLAN',
      en: 'MULTI-CAM LIVE · TALKSHOW · CONTENT PLAN',
    },
    summary: {
      vi: 'Thiết lập ánh sáng, âm thanh, switcher đa máy quay cho các buổi livestream y tế/talkshow/sự kiện kết hợp tư vấn cấu trúc nội dung giữ chân người xem lâu dài.',
      en: 'Reliable multi-camera livestream production (medical talks, webinars, live shows) paired with structured content planning built to maximize audience retention.',
    },
    deliverables: {
      vi: [
        'Vận hành Livestream đa nền tảng (YouTube / Facebook)',
        'Setup ánh sáng 3 điểm, micro phỏng vấn & đồ họa Lower Third',
        'Tái chế bản ghi Live thành chuỗi Short Clip 9:16',
        'Lập kế hoạch chủ đề & cấu trúc kịch bản tháng',
      ],
      en: [
        'Multi-platform YouTube/Facebook live switching',
        '3-point lighting, clean audio & live lower-thirds',
        'Repurposing live streams into 9:16 vertical reels',
        'Monthly topic & retention scripting roadmap',
      ],
    },
    workflow: {
      vi: [
        'Khảo sát mạng, âm thanh & kịch bản chạy live',
        'Tổng duyệt kỹ thuật (Test Signal & Lower Third)',
        'Phát sóng ổn định & bàn giao file record HD',
      ],
      en: [
        'Network, audio & cue-sheet site check',
        'Full tech rehearsal (signal & graphics check)',
        'Broadcast execution & clean HD archive',
      ],
    },
    portfolioType: 'video',
  },
]

interface ExpertisePageProps {
  onBook: () => void
  onOpenZalo: () => void
  onGoWorks: () => void
  onGoPhoto: () => void
}

export const ExpertisePage: React.FC<ExpertisePageProps> = ({
  onBook,
  onOpenZalo,
  onGoWorks,
  onGoPhoto,
}) => {
  const { lang } = usePreferences()
  const [expandedId, setExpandedId] = useState<string | null>('exp-video')

  const scrollToCap = (id: string) => {
    setExpandedId(id)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
  }

  return (
    <div className="pt-[98px] md:pt-[144px] pb-20 md:pb-24 px-3.5 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_CINEMA }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 border-b border-[#313131] pb-6 sm:pb-10 mb-6 sm:mb-8"
      >
        <div>
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3">
            [ {lang === 'vi' ? 'CHUYÊN MÔN · DỊCH VỤ' : 'CAPABILITIES · SERVICES'} ]
          </p>
          <h1 className="text-[36px] sm:text-[62px] md:text-[78px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#E34510]">{lang === 'vi' ? 'CHUYÊN' : 'CORE'}</span>{' '}
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'MÔN' : 'EXPERTISE'}</span>
          </h1>
        </div>
        <p className="text-[13px] sm:text-[14px] md:text-[16px] leading-relaxed text-[#BDBDBD] max-w-md lg:text-right">
          {lang === 'vi'
            ? 'Bấm vào từng hạng mục để xem chi tiết đầu việc & quy trình triển khai, hoặc đặt lịch hợp tác trực tiếp ngay bên dưới.'
            : 'Expand any discipline to inspect deliverables and production workflow, or book directly underneath.'}
        </p>
      </motion.div>

      {/* Quick Jump Strip — Single-row scrollable on mobile */}
      <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar items-center gap-1.5 sm:gap-2 mb-6 sm:mb-10 pb-1">
        {CAPABILITIES.map((cap) => {
          const active = expandedId === cap.id
          return (
            <button
              key={cap.id}
              type="button"
              onClick={() => scrollToCap(cap.id)}
              className={`font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em] px-2.5 sm:px-3 py-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#E34510] bg-[#E34510] text-white'
                  : 'border-[#313131] bg-[#050505] text-[#BDBDBD] hover:border-[#E34510] hover:text-[#F3F4F6]'
              }`}
            >
              {cap.num} · {cap.title[lang]}
            </button>
          )
        })}
      </div>

      {/* 6 Capability Cards — Miniature-desktop 2-col grid on mobile, expanding to full 2-col when opened */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6">
        {CAPABILITIES.map((cap, idx) => {
          const isOpen = expandedId === cap.id
          return (
            <motion.article
              id={cap.id}
              key={cap.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.05, ease: EASE_CINEMA }}
              className={`group bg-[#050505] border transition-colors flex flex-col ${
                isOpen
                  ? 'col-span-2 lg:col-span-1 border-[#E34510]'
                  : 'col-span-1 border-[#313131] hover:border-[#E34510]/80'
              }`}
            >
              {/* Clickable Card Header */}
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : cap.id)}
                className="w-full text-left p-3.5 sm:p-6 md:p-7 flex flex-col gap-2.5 sm:gap-4 cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex items-start justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <span className="font-mono-label text-[8.5px] sm:text-[11px] font-bold text-[#E34510] block mb-1 sm:mb-1.5 truncate">
                      {cap.num} / {cap.tagline[lang]}
                    </span>
                    <h2 className="text-[14px] sm:text-[24px] md:text-[26px] font-bold uppercase leading-tight text-[#F3F4F6] group-hover:text-[#E34510] transition-colors">
                      {cap.title[lang]}
                    </h2>
                  </div>
                  <DotExpertiseIcon
                    id={cap.iconId}
                    className="w-8 h-8 sm:w-12 sm:h-12 md:w-13 md:h-13 shrink-0"
                  />
                </div>

                <p className="text-[11.5px] sm:text-[14px] md:text-[15px] leading-relaxed text-[#BDBDBD] line-clamp-3 sm:line-clamp-none">
                  {cap.summary[lang]}
                </p>

                <div className="inline-flex items-center gap-1 sm:gap-1.5 font-mono-label text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#E34510]">
                  <span>
                    {isOpen
                      ? lang === 'vi'
                        ? 'THU GỌN'
                        : 'HIDE'
                      : lang === 'vi'
                      ? 'CHI TIẾT'
                      : 'DETAILS'}
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Expandable Deliverables & Workflow */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_CINEMA }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 md:px-7 pb-5 sm:pb-6 pt-3 border-t border-[#313131] grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <p className="font-mono-label text-[9.5px] uppercase tracking-[0.2em] text-[#E34510] mb-2.5 sm:mb-3">
                          {lang === 'vi' ? 'ĐẦU VIỆC THỰC HIỆN' : 'DELIVERABLES'}
                        </p>
                        <ul className="space-y-1.5 sm:space-y-2 text-[12.5px] sm:text-[13.5px] text-[#F3F4F6]/90">
                          {cap.deliverables[lang].map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="inline-block w-1.5 h-1.5 bg-[#E34510] mt-[7px] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-mono-label text-[9.5px] uppercase tracking-[0.2em] text-[#666666] mb-2.5 sm:mb-3">
                          {lang === 'vi' ? 'QUY TRÌNH 3 BƯỚC' : '3-STEP WORKFLOW'}
                        </p>
                        <ol className="space-y-1.5 sm:space-y-2 text-[12.5px] sm:text-[13.5px] text-[#BDBDBD]">
                          {cap.workflow[lang].map((step, sIdx) => (
                            <li key={step} className="flex items-start gap-2">
                              <span className="font-mono-label text-[10px] font-bold text-[#E34510] mt-[2px] shrink-0">
                                0{sIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Booking Bar under EVERY capability */}
              <div className="mt-auto px-3 sm:px-6 md:px-7 py-3 sm:py-4 border-t border-[#313131] flex flex-wrap items-center justify-between gap-2 bg-black/30">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={onBook}
                    className="inline-flex items-center gap-1 bg-[#E34510] hover:bg-[#f25924] text-white px-2.5 sm:px-4 py-1.5 sm:py-2 font-mono-label text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'vi' ? 'BOOKING' : 'BOOK'}</span>
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenZalo}
                    className="hidden sm:inline-flex items-center gap-1.5 border border-[#313131] hover:border-[#E34510] text-[#F3F4F6] hover:text-[#E34510] px-3 py-2 font-mono-label text-[10px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>ZALO QR</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={cap.portfolioType === 'photo' ? onGoPhoto : onGoWorks}
                  className="font-mono-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
                >
                  {lang === 'vi' ? 'MẪU →' : 'WORK →'}
                </button>
              </div>
            </motion.article>
          )
        })}
      </div>
    </div>
  )
}

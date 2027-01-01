import React from 'react'
import type { ArticleCategory, ArticleItem } from '../data/articles'

interface ArticleCoverArtworkProps {
  article: ArticleItem
  index: number
  lang: 'vi' | 'en'
  variant?: 'card' | 'hero'
}

export function getLocalizedArticleCategory(
  category: 'All' | ArticleCategory,
  lang: 'vi' | 'en'
): string {
  if (lang === 'en') return category
  switch (category) {
    case 'All':
      return 'Tất cả'
    case 'Film & Editing':
      return 'Dựng phim & Đạo diễn'
    case 'Color & Camera':
      return 'Màu sắc & Máy quay'
    case 'Event & Photo':
      return 'Sự kiện & Ánh sáng'
    case 'Short-Form':
      return 'Video ngắn 9:16'
  }
}

interface CoverMeta {
  code: string
  specLeft: string
  specRight: string
  headline: { vi: string; en: string }
  accentLabel: string
}

const COVER_META: Record<string, CoverMeta> = {
  'nhip-dung-micro-stories-cho-phim-thuong-mai': {
    code: 'FN-01',
    specLeft: '24 FPS · NLE TIMELINE',
    specRight: 'MICRO-STORY ARC',
    headline: { vi: 'NHỊP DỰNG PHIM THƯƠNG MẠI', en: 'COMMERCIAL EDIT RHYTHM' },
    accentLabel: '00:00:02:14',
  },
  'color-correction-truoc-color-grading': {
    code: 'FN-02',
    specLeft: 'REC.709 · NODE TREE',
    specRight: 'COLOR PIPELINE',
    headline: { vi: 'CÂN MÀU & CHỈNH MÀU', en: 'CORRECTION VS GRADING' },
    accentLabel: 'I-LINE 70 IRE',
  },
  'phoi-sang-log-sony-fx3-giu-dynamic-range': {
    code: 'FN-03',
    specLeft: 'SONY FX3 · S-LOG3',
    specRight: 'CINE EI 800 / 12800',
    headline: { vi: 'PHƠI SÁNG LOG & DYNAMIC RANGE', en: 'LOG EXPOSURE & DR' },
    accentLabel: '+1.7 EV',
  },
  'anh-sang-su-kien-kho-va-cach-xu-ly-flicker': {
    code: 'FN-04',
    specLeft: '50HZ AC · STAGE LED',
    specRight: 'ANTI-FLICKER',
    headline: { vi: 'ÁNH SÁNG SỰ KIỆN & KHỬ FLICKER', en: 'STAGE LIGHT & FLICKER' },
    accentLabel: '1/50S · 180°',
  },
  'anh-sang-3-diem-khi-chuyen-tu-anh-sang-video': {
    code: 'FN-05',
    specLeft: 'KEY · FILL · RIM',
    specRight: 'LIGHTING PLOT',
    headline: { vi: 'BỐ CỤC ÁNH SÁNG 3 ĐIỂM', en: '3-POINT LIGHTING PLOT' },
    accentLabel: '45° · 5600K',
  },
  'cong-thuc-ke-chuyen-short-form-9-16': {
    code: 'FN-06',
    specLeft: '9:16 VERTICAL · 3S HOOK',
    specRight: 'RETENTION CURVE',
    headline: { vi: 'KỂ CHUYỆN VIDEO NGẮN 9:16', en: '9:16 SHORT-FORM CRAFT' },
    accentLabel: '82% HOLD',
  },
  'sound-design-mixing-14-lufs-cam-xuc-dien-anh': {
    code: 'FN-07',
    specLeft: 'STEREO MIX · -1.0 DBTP',
    specRight: 'SOUND DESIGN',
    headline: { vi: 'THIẾT KẾ ÂM THANH & MIXING', en: 'CINEMA SOUND & MIXING' },
    accentLabel: '-14 LUFS',
  },
  'thiet-ke-visual-led-san-khau-va-pre-production': {
    code: 'FN-08',
    specLeft: '3840 × 1080 · PIXEL MAP',
    specRight: 'STAGE VISUAL LED',
    headline: { vi: 'VISUAL LED SÂN KHẤU 4K', en: 'STAGE VISUAL LED 4K' },
    accentLabel: 'MAIN + WINGS',
  },
}

const renderTechnicalDiagram = (slug: string) => {
  switch (slug) {
    case 'nhip-dung-micro-stories-cho-phim-thuong-mai':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* Subtle ruler ticks */}
          <g stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1">
            {Array.from({ length: 17 }).map((_, i) => (
              <line key={i} x1={40 + i * 35} y1="76" x2={40 + i * 35} y2={i % 4 === 0 ? 94 : 84} />
            ))}
            <line x1="40" y1="94" x2="600" y2="94" />
          </g>
          {/* Timeline tracks */}
          <g>
            {/* V2 track */}
            <rect x="76" y="114" width="128" height="24" fill="#1A1A1A" stroke="#3A3A3A" />
            <rect x="214" y="114" width="160" height="24" fill="#E34510" fillOpacity="0.22" stroke="#E34510" />
            <rect x="384" y="114" width="176" height="24" fill="#1A1A1A" stroke="#3A3A3A" />
            {/* V1 track */}
            <rect x="44" y="148" width="112" height="30" fill="#141414" stroke="#4A4A4A" />
            <rect x="162" y="148" width="96" height="30" fill="#141414" stroke="#4A4A4A" />
            <rect x="264" y="148" width="144" height="30" fill="#E34510" fillOpacity="0.85" />
            <rect x="414" y="148" width="182" height="30" fill="#141414" stroke="#4A4A4A" />
            {/* Audio waveform track */}
            <rect x="44" y="190" width="552" height="34" fill="#0F0F0F" stroke="#2D2D2D" />
            <path
              d="M54 207 L72 200 L86 214 L104 196 L122 218 L142 202 L162 212 L182 195 L204 219 L226 198 L248 214 L270 192 L292 222 L314 196 L336 218 L358 194 L382 216 L406 202 L430 214 L456 197 L482 216 L508 201 L534 212 L560 203 L586 207"
              fill="none"
              stroke="#E34510"
              strokeOpacity="0.72"
              strokeWidth="1.6"
            />
          </g>
          {/* Playhead */}
          <line x1="312" y1="68" x2="312" y2="244" stroke="#E34510" strokeWidth="2" />
          <polygon points="304,68 320,68 312,80" fill="#E34510" />
          {/* Story arc markers */}
          <g fill="#BDBDBD" fontSize="9" fontFamily="monospace" letterSpacing="2">
            <text x="52" y="167">01 HOOK</text>
            <text x="276" y="167" fill="#FFFFFF" fontWeight="bold">02 CLIMAX CUT</text>
            <text x="428" y="167">03 PAYOFF</text>
          </g>
        </svg>
      )

    case 'color-correction-truoc-color-grading':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* Vectorscope circle */}
          <g transform="translate(465, 165)">
            <circle cx="0" cy="0" r="84" fill="#0C0C0C" stroke="#333333" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="56" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 4" />
            <circle cx="0" cy="0" r="28" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" />
            <line x1="-84" y1="0" x2="84" y2="0" stroke="#FFFFFF" strokeOpacity="0.1" />
            <line x1="0" y1="-84" x2="0" y2="84" stroke="#FFFFFF" strokeOpacity="0.1" />
            {/* Skin tone I-line */}
            <line x1="0" y1="0" x2="-48" y2="-68" stroke="#E34510" strokeWidth="1.8" strokeDasharray="4 3" />
            <ellipse cx="-20" cy="-26" rx="22" ry="12" transform="rotate(35 -20 -26)" fill="#E34510" fillOpacity="0.28" stroke="#E34510" strokeWidth="1.2" />
            <circle cx="-48" cy="-68" r="3" fill="#E34510" />
            <text x="-74" y="-70" fill="#E34510" fontSize="8" fontFamily="monospace">SKIN</text>
          </g>
          {/* Node Pipeline */}
          <g fontFamily="monospace" fontSize="9">
            <line x1="128" y1="158" x2="174" y2="158" stroke="#666666" strokeWidth="1.5" />
            <line x1="254" y1="158" x2="298" y2="158" stroke="#E34510" strokeWidth="1.8" />
            <rect x="46" y="136" width="82" height="44" fill="#121212" stroke="#3C3C3C" />
            <text x="58" y="155" fill="#777777">01 CST</text>
            <text x="58" y="169" fill="#F3F4F6">BALANCE</text>

            <rect x="174" y="136" width="80" height="44" fill="#121212" stroke="#525252" />
            <text x="186" y="155" fill="#777777">02 EXP</text>
            <text x="186" y="169" fill="#F3F4F6">MATCH</text>

            <rect x="298" y="136" width="82" height="44" fill="#E34510" fillOpacity="0.2" stroke="#E34510" strokeWidth="1.5" />
            <text x="310" y="155" fill="#E34510">03 LOOK</text>
            <text x="310" y="169" fill="#FFFFFF" fontWeight="bold">GRADING</text>
          </g>
          {/* RGB Parade bars */}
          <g transform="translate(46, 206)">
            <rect x="0" y="0" width="334" height="36" fill="#0B0B0B" stroke="#262626" />
            <path d="M12 28 Q45 8 80 22 T106 16" fill="none" stroke="#EF4444" strokeWidth="1.8" />
            <path d="M126 26 Q160 12 192 20 T220 14" fill="none" stroke="#22C55E" strokeWidth="1.8" />
            <path d="M238 29 Q270 10 302 24 T324 18" fill="none" stroke="#3B82F6" strokeWidth="1.8" />
          </g>
        </svg>
      )

    case 'phoi-sang-log-sony-fx3-giu-dynamic-range':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* IRE Grid */}
          <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
            {[84, 124, 164, 204, 244].map((y) => (
              <line key={y} x1="56" y1={y} x2="584" y2={y} />
            ))}
            {[110, 215, 320, 425, 530].map((x) => (
              <line key={x} x1={x} y1="74" x2={x} y2="254" />
            ))}
          </g>
          {/* Rec709 clipped curve */}
          <path
            d="M56 244 C180 244, 250 110, 390 88 L584 86"
            fill="none"
            stroke="#555555"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          {/* S-Log3 smooth curve */}
          <path
            d="M56 232 C170 218, 285 162, 410 120 C485 96, 538 86, 584 82"
            fill="none"
            stroke="#E34510"
            strokeWidth="2.8"
          />
          {/* Middle grey marker */}
          <circle cx="320" cy="154" r="5" fill="#E34510" />
          <line x1="320" y1="154" x2="320" y2="244" stroke="#E34510" strokeOpacity="0.45" strokeDasharray="3 3" />
          <g fontFamily="monospace" fontSize="9" fill="#999999">
            <text x="58" y="80">100 IRE</text>
            <text x="58" y="160">41% MID GREY</text>
            <text x="58" y="240">0 IRE</text>
            <text x="332" y="150" fill="#FFFFFF" fontWeight="bold">S-LOG3 · ETTR +1.7 EV</text>
            <text x="454" y="128" fill="#666666">REC.709 CLIP</text>
          </g>
        </svg>
      )

    case 'anh-sang-su-kien-kho-va-cach-xu-ly-flicker':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* Stage lighting beams */}
          <polygon points="150,58 70,250 225,250" fill="url(#beamGrad)" />
          <polygon points="320,58 235,250 405,250" fill="url(#beamGrad)" />
          <polygon points="490,58 415,250 570,250" fill="url(#beamGrad)" />
          <defs>
            <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E34510" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#E34510" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {/* Truss bar */}
          <line x1="90" y1="58" x2="550" y2="58" stroke="#525252" strokeWidth="2.5" />
          {[150, 320, 490].map((cx) => (
            <rect key={cx} x={cx - 10} y="50" width="20" height="12" fill="#E34510" />
          ))}
          {/* 50Hz AC anti-flicker sine wave */}
          <path
            d="M64 196 Q104 146 144 196 T224 196 T304 196 T384 196 T464 196 T544 196"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="1.8"
          />
          <line x1="64" y1="196" x2="576" y2="196" stroke="#E34510" strokeWidth="1" strokeDasharray="4 4" />
          <g fontFamily="monospace" fontSize="9" fill="#BDBDBD">
            <text x="64" y="236">50HZ SYNC WINDOW</text>
            <text x="448" y="236" fill="#E34510" fontWeight="bold">SHUTTER 1/50 · 1/100</text>
          </g>
        </svg>
      )

    case 'anh-sang-3-diem-khi-chuyen-tu-anh-sang-video':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* Top-down studio radar rings */}
          <g transform="translate(320, 168)">
            <circle cx="0" cy="0" r="108" fill="none" stroke="#FFFFFF" strokeOpacity="0.09" />
            <circle cx="0" cy="0" r="68" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeDasharray="3 4" />
            {/* Subject */}
            <circle cx="0" cy="0" r="14" fill="#F3F4F6" />
            <text x="-22" y="28" fill="#BDBDBD" fontSize="8.5" fontFamily="monospace">SUBJECT</text>
            {/* Key light 45 deg */}
            <line x1="-88" y1="74" x2="-16" y2="14" stroke="#E34510" strokeWidth="2" />
            <polygon points="-108,82 -80,58 -72,92" fill="#E34510" />
            <text x="-170" y="96" fill="#E34510" fontSize="9.5" fontFamily="monospace" fontWeight="bold">KEY 45°</text>
            {/* Fill light */}
            <line x1="94" y1="68" x2="18" y2="12" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="4 3" />
            <rect x="86" y="60" width="22" height="14" fill="#1E1E1E" stroke="#BDBDBD" />
            <text x="116" y="72" fill="#BDBDBD" fontSize="9" fontFamily="monospace">FILL -2EV</text>
            {/* Rim / Back light */}
            <line x1="76" y1="-82" x2="14" y2="-16" stroke="#E34510" strokeOpacity="0.8" strokeWidth="1.6" />
            <circle cx="80" cy="-86" r="8" fill="#1A1A1A" stroke="#E34510" strokeWidth="1.8" />
            <text x="96" y="-82" fill="#E34510" fontSize="9" fontFamily="monospace">RIM / HAIR</text>
            {/* Camera */}
            <rect x="-12" y="92" width="24" height="18" fill="#1A1A1A" stroke="#F3F4F6" strokeWidth="1.4" />
            <text x="-22" y="124" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">CAMERA</text>
          </g>
        </svg>
      )

    case 'cong-thuc-ke-chuyen-short-form-9-16':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* 9:16 Safe frame on left */}
          <g transform="translate(86, 56)">
            <rect x="0" y="0" width="122" height="216" fill="#0E0E0E" stroke="#444444" strokeWidth="1.5" />
            <rect x="10" y="28" width="102" height="142" fill="none" stroke="#E34510" strokeDasharray="4 3" />
            <text x="20" y="48" fill="#E34510" fontSize="8.5" fontFamily="monospace" fontWeight="bold">9:16 SAFE</text>
            <text x="20" y="156" fill="#777777" fontSize="7.5" fontFamily="monospace">CAPTION ZONE</text>
            {/* Simulated UI icons on right edge */}
            <circle cx="104" cy="112" r="5" fill="#2A2A2A" />
            <circle cx="104" cy="130" r="5" fill="#2A2A2A" />
            <circle cx="104" cy="148" r="5" fill="#2A2A2A" />
          </g>
          {/* Retention curve on right */}
          <g transform="translate(248, 86)">
            <line x1="0" y1="154" x2="328" y2="154" stroke="#333333" strokeWidth="1.2" />
            <line x1="0" y1="16" x2="0" y2="154" stroke="#333333" strokeWidth="1.2" />
            {/* 3-sec hook highlight band */}
            <rect x="1" y="16" width="76" height="138" fill="#E34510" fillOpacity="0.14" />
            <path
              d="M2 24 C34 26, 62 42, 78 46 C142 54, 215 62, 322 72"
              fill="none"
              stroke="#E34510"
              strokeWidth="2.8"
            />
            <path
              d="M2 24 C28 76, 56 116, 120 134 C196 146, 260 148, 322 150"
              fill="none"
              stroke="#555555"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <circle cx="78" cy="46" r="4.5" fill="#FFFFFF" stroke="#E34510" strokeWidth="2" />
            <g fontFamily="monospace" fontSize="9">
              <text x="10" y="34" fill="#E34510" fontWeight="bold">0–3S HOOK</text>
              <text x="92" y="42" fill="#FFFFFF">82% RETENTION</text>
              <text x="190" y="138" fill="#666666">AVERAGE DROP-OFF</text>
            </g>
          </g>
        </svg>
      )

    case 'sound-design-mixing-14-lufs-cam-xuc-dien-anh':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* Multi-bar audio spectrum */}
          <g transform="translate(64, 72)">
            {[28, 44, 72, 96, 64, 118, 146, 130, 88, 152, 168, 124, 92, 142, 112, 78, 132, 98, 66, 52, 82, 58, 36, 24].map(
              (h, i) => {
                const isPeak = h > 125
                return (
                  <rect
                    key={i}
                    x={i * 21}
                    y={176 - h}
                    width="13"
                    height={h}
                    fill={isPeak ? '#E34510' : '#262626'}
                    stroke={isPeak ? '#E34510' : '#3F3F3F'}
                  />
                )
              }
            )}
            {/* -14 LUFS ceiling line */}
            <line x1="-10" y1="48" x2="512" y2="48" stroke="#E34510" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="380" y="40" fill="#E34510" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
              TARGET -14 LUFS
            </text>
            <g fontFamily="monospace" fontSize="8.5" fill="#888888">
              <text x="0" y="198">DIALOGUE -12DB</text>
              <text x="190" y="198">SFX / FOLEY</text>
              <text x="378" y="198">SCORE -22DB</text>
            </g>
          </g>
        </svg>
      )

    default:
      // thiet-ke-visual-led-san-khau-va-pre-production
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" aria-hidden="true">
          {/* Perspective Stage LED Pixel Map */}
          <g transform="translate(56, 72)">
            {/* Left wing */}
            <polygon points="0,24 96,10 96,164 0,150" fill="#131313" stroke="#444444" strokeWidth="1.4" />
            {/* Main LED Wall */}
            <rect x="110" y="8" width="308" height="158" fill="#0E0E0E" stroke="#E34510" strokeWidth="1.8" />
            {/* Pixel grid inside Main LED */}
            <g stroke="#E34510" strokeOpacity="0.22" strokeWidth="1">
              {[161, 212, 264, 315, 367].map((x) => (
                <line key={x} x1={x} y1="8" x2={x} y2="166" />
              ))}
              {[48, 87, 127].map((y) => (
                <line key={y} x1="110" y1={y} x2="418" y2={y} />
              ))}
            </g>
            {/* Center safe guide */}
            <rect x="172" y="42" width="184" height="90" fill="#E34510" fillOpacity="0.14" stroke="#FFFFFF" strokeOpacity="0.6" strokeDasharray="4 3" />
            <text x="202" y="91" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold" letterSpacing="2">
              3840 × 1080 PX
            </text>
            {/* Right wing */}
            <polygon points="432,10 528,24 528,150 432,164" fill="#131313" stroke="#444444" strokeWidth="1.4" />
            {/* Stage floor line */}
            <line x1="20" y1="186" x2="508" y2="186" stroke="#333333" strokeWidth="1.5" />
            <text x="218" y="204" fill="#888888" fontSize="8.5" fontFamily="monospace" letterSpacing="2">
              STAGE CENTER AXIS
            </text>
          </g>
        </svg>
      )
  }
}

export const ArticleCoverArtwork: React.FC<ArticleCoverArtworkProps> = ({
  article,
  index,
  lang,
  variant = 'card',
}) => {
  const meta = COVER_META[article.slug] ?? {
    code: `FN-${String(index + 1).padStart(2, '0')}`,
    specLeft: 'LUCAS FIELD NOTES',
    specRight: 'PRODUCTION GUIDE',
    headline: { vi: article.title.vi, en: article.title.en },
    accentLabel: article.readTime,
  }

  const isHero = variant === 'hero'

  return (
    <div
      className="relative w-full h-full bg-[#070707] text-[#F3F4F6] overflow-hidden select-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at 82% 18%, rgba(227,69,16,0.16), transparent 48%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 28px 28px, 28px 28px',
      }}
    >
      {/* Top Technical Telemetry Bar */}
      <div
        className={`absolute top-0 inset-x-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/55 backdrop-blur-[2px] ${
          isHero ? 'px-5 py-2.5' : 'px-2.5 sm:px-4 py-1.5 sm:py-2'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`font-mono-label font-bold text-[#E34510] tracking-[0.18em] ${
              isHero ? 'text-[11px]' : 'text-[8px] sm:text-[10px]'
            }`}
          >
            {meta.code}
          </span>
          <span className="text-white/25 text-[9px]">/</span>
          <span
            className={`font-mono-label uppercase text-[#BDBDBD] tracking-[0.14em] truncate ${
              isHero ? 'text-[10px]' : 'text-[7px] sm:text-[9px]'
            }`}
          >
            {getLocalizedArticleCategory(article.category, lang)}
          </span>
        </div>
        <span
          className={`font-mono-label uppercase text-[#F3F4F6] bg-[#E34510] px-1.5 py-0.5 font-bold tracking-[0.14em] shrink-0 ${
            isHero ? 'text-[10px] px-2.5 py-1' : 'text-[7px] sm:text-[8.5px]'
          }`}
        >
          {meta.accentLabel}
        </span>
      </div>

      {/* Central Precision Cinema Diagram */}
      <div className="absolute inset-0 flex items-center justify-center pt-5 pb-7 sm:pt-6 sm:pb-9 px-2 transition-transform duration-700 group-hover:scale-[1.03]">
        {renderTechnicalDiagram(article.slug)}
      </div>

      {/* Bottom Swiss Editorial Strip */}
      <div
        className={`absolute bottom-0 inset-x-0 z-10 flex items-end justify-between gap-2 border-t border-white/10 bg-gradient-to-t from-black/95 via-black/80 to-transparent ${
          isHero ? 'px-5 py-3.5' : 'px-2.5 sm:px-4 py-2 sm:py-3'
        }`}
      >
        <div className="min-w-0">
          <p
            className={`font-mono-label uppercase tracking-[0.18em] text-[#8A8A8A] truncate ${
              isHero ? 'text-[10px] mb-1' : 'text-[6.5px] sm:text-[8.5px] mb-0.5'
            }`}
          >
            {meta.specLeft}
          </p>
          <p
            className={`font-bold uppercase tracking-[-0.02em] text-[#F3F4F6] leading-tight truncate ${
              isHero ? 'text-[18px] sm:text-[24px]' : 'text-[10px] sm:text-[14px] md:text-[15px]'
            }`}
          >
            {meta.headline[lang]}
          </p>
        </div>
        <span
          className={`hidden sm:inline-block font-mono-label uppercase tracking-[0.18em] text-[#E34510] shrink-0 ${
            isHero ? 'text-[10px]' : 'text-[8.5px]'
          }`}
        >
          {meta.specRight}
        </span>
      </div>
    </div>
  )
}

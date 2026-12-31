import React from 'react'
import { ArrowUpRight, QrCode } from 'lucide-react'
import { DotSocialIcon } from './DotIcons'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO } from '../data/site'

interface LocationSocialBlockProps {
  onOpenZalo: () => void
  className?: string
}

/**
 * Architectural Ho Chi Minh City mini-skyline card + tactile dot-matrix social links.
 * Uses semantic theme classes so Dark Mode (#050505 / #F3F4F6) and Light Mode (#FFFFFF / #111111) stay crisp.
 */
export const LocationSocialBlock: React.FC<LocationSocialBlockProps> = ({
  onOpenZalo,
  className = '',
}) => {
  const { lang } = usePreferences()

  return (
    <div className={`flex flex-col gap-8 ${className}`}>
      {/* LOCATION + HCMC VISUAL MINI-CARD */}
      <div>
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#666666] mb-3">
          {lang === 'vi' ? 'ĐỊA ĐIỂM' : 'LOCATION'}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="text-[16px] md:text-[18px] font-bold uppercase tracking-[0.02em] text-[#F3F4F6]">
            {SITE_INFO.address}
          </p>
        </div>

        {/* Sleek Rectangular HCMC Skyline Card */}
        <div className="mt-4 group relative w-full max-w-[400px] border border-[#313131] hover:border-[#E34510] bg-[#050505] p-2.5 sm:p-3 flex items-center gap-3 sm:gap-4 transition-colors duration-300 overflow-hidden">
          {/* Subtle top corner orange tick */}
          <span
            className="absolute top-0 right-0 w-3 h-[2px] bg-[#E34510]"
            aria-hidden="true"
          />

          {/* Mini SVG Skyline: Landmark 81 + Bitexco + Ba Son Bridge + Saigon River */}
          <div className="relative shrink-0 w-[136px] sm:w-[174px] h-[52px] sm:h-[58px] border border-[#313131]/70 bg-black overflow-hidden flex items-end">
            <svg
              viewBox="0 0 180 60"
              className="w-full h-full text-[#F3F4F6]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Ho Chi Minh City Skyline — Landmark 81 & Bitexco"
            >
              {/* Subtle radial orange glow behind Landmark 81 */}
              <circle cx="52" cy="18" r="22" fill="#E34510" fillOpacity="0.18" />

              {/* Dotted horizon grid */}
              {[12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132, 144, 156, 168].map((x) => (
                <circle key={`d-${x}`} cx={x} cy="10" r="0.6" fill="currentColor" fillOpacity="0.22" />
              ))}

              {/* Distant mid-rise blocks */}
              <rect x="8" y="34" width="12" height="14" fill="currentColor" fillOpacity="0.28" />
              <rect x="22" y="28" width="9" height="20" fill="currentColor" fillOpacity="0.35" />
              <rect x="66" y="32" width="10" height="16" fill="currentColor" fillOpacity="0.26" />
              <rect x="132" y="33" width="12" height="15" fill="currentColor" fillOpacity="0.28" />
              <rect x="150" y="29" width="10" height="19" fill="currentColor" fillOpacity="0.34" />
              <rect x="163" y="36" width="9" height="12" fill="currentColor" fillOpacity="0.22" />

              {/* Landmark 81 (Stepped bamboo-inspired cluster + orange spire) */}
              <rect x="40" y="26" width="5" height="22" fill="currentColor" fillOpacity="0.72" />
              <rect x="45" y="18" width="5" height="30" fill="currentColor" fillOpacity="0.88" />
              <rect x="50" y="10" width="5" height="38" fill="currentColor" />
              <rect x="55" y="21" width="5" height="27" fill="currentColor" fillOpacity="0.82" />
              <rect x="60" y="30" width="4" height="18" fill="currentColor" fillOpacity="0.62" />
              {/* Landmark 81 Spire */}
              <line x1="52.5" y1="10" x2="52.5" y2="3" stroke="#E34510" strokeWidth="1.5" />
              <circle cx="52.5" cy="3" r="1.8" fill="#E34510" />

              {/* Ba Son / Thu Thiem Cable-Stayed Bridge */}
              <path d="M90 48L98 16L106 48" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.5" />
              <line x1="98" y1="16" x2="74" y2="48" stroke="currentColor" strokeOpacity="0.38" strokeWidth="0.8" />
              <line x1="98" y1="16" x2="82" y2="48" stroke="currentColor" strokeOpacity="0.38" strokeWidth="0.8" />
              <line x1="98" y1="16" x2="114" y2="48" stroke="#E34510" strokeOpacity="0.7" strokeWidth="0.8" />
              <line x1="98" y1="16" x2="122" y2="48" stroke="#E34510" strokeOpacity="0.55" strokeWidth="0.8" />

              {/* Bitexco Financial Tower (Lotus silhouette + iconic helipad) */}
              <path
                d="M118 48L121 19Q124 14 128 19L130 48Z"
                fill="currentColor"
                fillOpacity="0.92"
              />
              {/* Helipad jutting out */}
              <rect x="128" y="25" width="7" height="2" rx="1" fill="#E34510" />

              {/* Saigon River baseline + dot reflection */}
              <line x1="0" y1="48" x2="180" y2="48" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
              {[18, 32, 46, 52, 58, 76, 98, 122, 136, 152, 164].map((x, idx) => (
                <rect
                  key={`r-${x}`}
                  x={x}
                  y={idx % 2 === 0 ? 52 : 55}
                  width={x === 52 || x === 122 ? 9 : 4}
                  height="1.4"
                  fill={x === 52 || x === 122 ? '#E34510' : 'currentColor'}
                  fillOpacity={x === 52 || x === 122 ? 0.85 : 0.35}
                />
              ))}
            </svg>

            {/* Pulsing live dot */}
            <span className="absolute top-2 left-2 flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E34510] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E34510]" />
            </span>
          </div>

          {/* Right telemetry info */}
          <div className="min-w-0 flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3F4F6]">
                SAIGON · SGN
              </span>
              <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#E34510]/15 text-[#E34510] border border-[#E34510]/40">
                GMT+7
              </span>
            </div>
            <p className="font-mono-label text-[10px] tracking-[0.08em] text-[#BDBDBD] tabular-nums">
              10.7769° N, 106.7009° E
            </p>
            <p className="font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#666666]">
              {lang === 'vi' ? 'HOẠT ĐỘNG TOÀN QUỐC' : 'AVAILABLE NATIONWIDE'}
            </p>
          </div>
        </div>
      </div>

      {/* DOT-STYLE SOCIAL ICON BUTTONS */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 pt-1">
        {SITE_INFO.socials.map((s) => {
          const isZalo = s.label === 'ZALO'
          const cardClass =
            'group inline-flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 border border-[#313131] hover:border-[#E34510] bg-[#050505] px-2.5 py-2 sm:px-3.5 sm:py-2.5 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer'

          const content = (
            <>
              <span className="inline-flex items-center justify-center w-6 h-6 shrink-0">
                <DotSocialIcon platform={s.label} className="w-6 h-6" />
              </span>
              <span
                className={`font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  isZalo
                    ? 'text-[#E34510] group-hover:text-[#F3F4F6]'
                    : 'text-[#F3F4F6] group-hover:text-[#E34510]'
                }`}
              >
                {isZalo ? 'ZALO QR' : s.label}
              </span>
              {isZalo ? (
                <QrCode className="w-3.5 h-3.5 text-[#E34510]/80 group-hover:text-[#F3F4F6] transition-colors" />
              ) : (
                <ArrowUpRight className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#E34510] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </>
          )

          return isZalo ? (
            <button key={s.label} type="button" onClick={onOpenZalo} className={cardClass}>
              {content}
            </button>
          ) : (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className={cardClass}
            >
              {content}
            </a>
          )
        })}
      </div>
    </div>
  )
}

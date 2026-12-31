import React, { useEffect, useId, useState } from 'react'
import { ArrowUpRight, Moon, QrCode, Sun } from 'lucide-react'
import { DotSocialIcon } from './DotIcons'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO } from '../data/site'
import { computeSaigonSkyState, getSaigonTimeInfo, type SaigonTimeInfo } from '../utils/saigonTime'

interface LocationSocialBlockProps {
  onOpenZalo: () => void
  className?: string
}

type SkylinePreviewMode = 'live' | 'night' | 'day'

const NIGHT_STARS = [
  { x: 16, y: 8, r: 0.65, o: 0.75 },
  { x: 31, y: 14, r: 0.55, o: 0.55 },
  { x: 42, y: 6, r: 0.7, o: 0.85 },
  { x: 68, y: 9, r: 0.6, o: 0.7 },
  { x: 79, y: 16, r: 0.5, o: 0.5 },
  { x: 92, y: 7, r: 0.75, o: 0.85 },
  { x: 112, y: 11, r: 0.55, o: 0.6 },
  { x: 126, y: 6, r: 0.65, o: 0.8 },
  { x: 148, y: 19, r: 0.5, o: 0.55 },
  { x: 162, y: 9, r: 0.7, o: 0.75 },
  { x: 171, y: 16, r: 0.55, o: 0.6 },
]

const NIGHT_WINDOWS = [
  { x: 11, y: 37 },
  { x: 15, y: 40 },
  { x: 24, y: 31 },
  { x: 27, y: 36 },
  { x: 24, y: 41 },
  { x: 42, y: 30 },
  { x: 47, y: 23 },
  { x: 47, y: 32 },
  { x: 52, y: 15 },
  { x: 52, y: 22 },
  { x: 52, y: 29 },
  { x: 52, y: 37 },
  { x: 57, y: 26 },
  { x: 57, y: 35 },
  { x: 69, y: 36 },
  { x: 72, y: 41 },
  { x: 123, y: 23 },
  { x: 125, y: 29 },
  { x: 123, y: 35 },
  { x: 126, y: 41 },
  { x: 136, y: 37 },
  { x: 153, y: 33 },
  { x: 156, y: 39 },
  { x: 166, y: 40 },
]

function getPhaseLabel(info: SaigonTimeInfo, lang: 'vi' | 'en'): string {
  if (info.phase === 'night') return lang === 'vi' ? 'BAN ĐÊM' : 'NIGHT'
  if (info.phase === 'dawn') return lang === 'vi' ? 'BÌNH MINH' : 'DAWN'
  if (info.phase === 'sunset') return lang === 'vi' ? 'HOÀNG HÔN' : 'SUNSET'
  return lang === 'vi' ? 'BAN NGÀY' : 'DAYTIME'
}

/**
 * Architectural Ho Chi Minh City mini-skyline card synced in real-time with Saigon (GMT+7):
 * - Night (18:30–05:29): Deep midnight sky, crescent moon, stars, glowing skyline & river reflections
 * - Dawn / Sunset: Golden terracotta twilight sky with low horizon sun
 * - Day (07:00–16:59): Crisp Saigon blue sky, radiant sun, soft clouds & sunlit river
 * Clicking the skyline frame toggles a quick Night/Day preview and clicks back to LIVE real-time.
 */
export const LocationSocialBlock: React.FC<LocationSocialBlockProps> = ({
  onOpenZalo,
  className = '',
}) => {
  const { lang } = usePreferences()
  const svgUid = useId().replace(/:/g, '')
  const [liveTime, setLiveTime] = useState<SaigonTimeInfo>(() => getSaigonTimeInfo())
  const [previewMode, setPreviewMode] = useState<SkylinePreviewMode>('live')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveTime(getSaigonTimeInfo())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const displayTime: SaigonTimeInfo =
    previewMode === 'night'
      ? computeSaigonSkyState(22, 30, liveTime.seconds)
      : previewMode === 'day'
      ? computeSaigonSkyState(10, 30, liveTime.seconds)
      : liveTime

  const isNight = displayTime.phase === 'night'
  const isDay = displayTime.phase === 'day'
  const isTwilight = displayTime.phase === 'dawn' || displayTime.phase === 'sunset'

  // Celestial arc positions
  const sunX = 24 + displayTime.sunProgress * 132
  const sunY = isTwilight
    ? 33 - Math.sin(displayTime.sunProgress * Math.PI) * 10
    : 26 - Math.sin(displayTime.sunProgress * Math.PI) * 14

  const moonX = previewMode === 'night' ? 142 : 24 + displayTime.moonProgress * 132
  const moonY = previewMode === 'night' ? 14 : 17 - Math.sin(displayTime.moonProgress * Math.PI) * 6

  // Phase-specific architectural palette (explicit hex so Light/Dark theme never washes out the real-time sky)
  const skyGradId = `sgn-sky-${svgUid}`
  const waterGradId = `sgn-water-${svgUid}`
  const glowGradId = `sgn-glow-${svgUid}`

  const buildingBack = isDay ? '#64748B' : isTwilight ? '#2B1B2E' : '#131C33'
  const buildingMid = isDay ? '#475569' : isTwilight ? '#1E1426' : '#1B2845'
  const buildingMain = isDay ? '#1E293B' : isTwilight ? '#15101F' : '#263554'
  const buildingHighlight = isDay ? '#CBD5E1' : isTwilight ? '#FB923C' : '#94A3B8'
  const bridgePylon = isDay ? '#F8FAFC' : isTwilight ? '#FDE68A' : '#E2E8F0'
  const bridgeCable = isDay ? '#E2E8F0' : isTwilight ? '#FDBA74' : '#94A3B8'
  const riverLine = isDay ? '#E0F2FE' : isTwilight ? '#FDBA74' : '#475569'

  const togglePreview = () => {
    setPreviewMode((prev) => {
      if (prev === 'live') return liveTime.isNight ? 'day' : 'night'
      return 'live'
    })
  }

  const phaseLabel = getPhaseLabel(displayTime, lang)

  return (
    <div className={`flex flex-col gap-8 ${className}`}>
      {/* LOCATION + REAL-TIME HCMC VISUAL MINI-CARD */}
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
        <div className="mt-4 group relative w-full max-w-[460px] border border-[#313131] hover:border-[#E34510] bg-[#050505] p-2.5 sm:p-3 flex items-center gap-3 sm:gap-4 transition-colors duration-300 overflow-hidden">
          {/* Subtle top corner orange tick */}
          <span
            className="absolute top-0 right-0 w-3 h-[2px] bg-[#E34510]"
            aria-hidden="true"
          />

          {/* Interactive Real-Time SVG Skyline: Click to preview opposite phase (Day <-> Night Moon) */}
          <button
            type="button"
            onClick={togglePreview}
            title={
              previewMode === 'live'
                ? lang === 'vi'
                  ? `Đang hiển thị thời gian thực (${phaseLabel}) — Bấm để xem thử bản ${
                      liveTime.isNight ? 'Ban Ngày' : 'Ban Đêm (Mặt Trăng)'
                    }`
                  : `Showing real-time Saigon (${phaseLabel}) — Click to preview ${
                      liveTime.isNight ? 'Daytime' : 'Night (Moon)'
                    }`
                : lang === 'vi'
                ? 'Bấm để quay về thời gian thực Sài Gòn'
                : 'Click to return to live Saigon time'
            }
            aria-label={
              previewMode === 'live'
                ? lang === 'vi'
                  ? `Khung cảnh Sài Gòn ${phaseLabel} thời gian thực. Bấm để xem thử ${
                      liveTime.isNight ? 'ban ngày' : 'ban đêm có mặt trăng'
                    }`
                  : `Real-time Saigon ${phaseLabel} skyline. Click to preview ${
                      liveTime.isNight ? 'daytime' : 'night with moon'
                    }`
                : lang === 'vi'
                ? 'Quay lại khung cảnh Sài Gòn thời gian thực'
                : 'Return to real-time Saigon skyline'
            }
            data-sky-phase={displayTime.phase}
            data-sky-mode={previewMode}
            className="relative shrink-0 w-[138px] sm:w-[176px] h-[54px] sm:h-[60px] border border-[#313131]/70 overflow-hidden flex items-end cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
          >
            <svg
              viewBox="0 0 180 60"
              className="w-full h-full block"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                {/* Sky gradient tuned per real-time Saigon phase */}
                <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="48" gradientUnits="userSpaceOnUse">
                  {isDay ? (
                    <>
                      <stop offset="0%" stopColor="#1D6FE2" />
                      <stop offset="55%" stopColor="#60B2FA" />
                      <stop offset="100%" stopColor="#D6F0FF" />
                    </>
                  ) : isTwilight ? (
                    <>
                      <stop offset="0%" stopColor="#1A1538" />
                      <stop offset="52%" stopColor="#8C2F1B" />
                      <stop offset="85%" stopColor="#E34510" />
                      <stop offset="100%" stopColor="#FDBA74" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#020510" />
                      <stop offset="58%" stopColor="#0A142C" />
                      <stop offset="100%" stopColor="#172446" />
                    </>
                  )}
                </linearGradient>

                {/* Saigon River gradient */}
                <linearGradient id={waterGradId} x1="0" y1="48" x2="0" y2="60" gradientUnits="userSpaceOnUse">
                  {isDay ? (
                    <>
                      <stop offset="0%" stopColor="#0284C7" />
                      <stop offset="100%" stopColor="#0369A1" />
                    </>
                  ) : isTwilight ? (
                    <>
                      <stop offset="0%" stopColor="#7C2D12" />
                      <stop offset="100%" stopColor="#1C0F13" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#0B152C" />
                      <stop offset="100%" stopColor="#030712" />
                    </>
                  )}
                </linearGradient>

                {/* Ambient celestial glow */}
                <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
                  {isNight ? (
                    <>
                      <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.28" />
                      <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#0A142C" stopOpacity="0" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.7" />
                      <stop offset="50%" stopColor={isTwilight ? '#E34510' : '#FDE047'} stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
                    </>
                  )}
                </radialGradient>
              </defs>

              {/* Sky Backdrop */}
              <rect x="0" y="0" width="180" height="48" fill={`url(#${skyGradId})`} />

              {/* NIGHT CELESTIAL LAYER: Stars + Crescent Moon */}
              {isNight && (
                <>
                  {NIGHT_STARS.map((st, idx) => (
                    <circle
                      key={`st-${idx}`}
                      cx={st.x}
                      cy={st.y}
                      r={st.r}
                      fill={idx % 3 === 0 ? '#FEF3C7' : '#F8FAFC'}
                      fillOpacity={st.o}
                    />
                  ))}

                  {/* Moonlight aura + crisp crescent moon */}
                  <g transform={`translate(${moonX.toFixed(1)}, ${moonY.toFixed(1)})`}>
                    <circle cx="0" cy="0" r="14" fill={`url(#${glowGradId})`} />
                    <path
                      d="M 2.32 -4.98 A 5.5 5.5 0 1 0 4.51 3.15 A 4.6 4.6 0 1 1 2.32 -4.98 Z"
                      fill="#F8FAFC"
                    />
                  </g>

                  {/* Subtle warm city glow behind Landmark 81 */}
                  <circle cx="52.5" cy="22" r="20" fill="#E34510" fillOpacity="0.12" />
                </>
              )}

              {/* DAY & TWILIGHT CELESTIAL LAYER: Sun + Soft Clouds */}
              {!isNight && (
                <>
                  <g transform={`translate(${sunX.toFixed(1)}, ${sunY.toFixed(1)})`}>
                    <circle cx="0" cy="0" r={isTwilight ? 18 : 16} fill={`url(#${glowGradId})`} />
                    <circle
                      cx="0"
                      cy="0"
                      r={isTwilight ? 5.2 : 4.6}
                      fill={isTwilight ? '#FDBA74' : '#FEF08A'}
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r={isTwilight ? 3.2 : 3}
                      fill="#FFFBEB"
                    />
                  </g>

                  {/* Minimalist Saigon clouds */}
                  {isDay && (
                    <>
                      <g fill="#FFFFFF" fillOpacity="0.62">
                        <rect x="20" y="13" width="18" height="3.2" rx="1.6" />
                        <rect x="24" y="10.5" width="10" height="3" rx="1.5" />
                      </g>
                      <g fill="#FFFFFF" fillOpacity="0.48">
                        <rect x="134" y="11" width="22" height="3.2" rx="1.6" />
                        <rect x="140" y="8.5" width="11" height="3" rx="1.5" />
                      </g>
                    </>
                  )}
                </>
              )}

              {/* Distant mid-rise skyline blocks */}
              <rect x="8" y="34" width="12" height="14" fill={buildingBack} />
              <rect x="22" y="28" width="9" height="20" fill={buildingMid} />
              <rect x="66" y="32" width="10" height="16" fill={buildingBack} />
              <rect x="132" y="33" width="12" height="15" fill={buildingBack} />
              <rect x="150" y="29" width="10" height="19" fill={buildingMid} />
              <rect x="163" y="36" width="9" height="12" fill={buildingBack} />

              {/* Landmark 81 (Stepped bamboo-inspired cluster + orange spire) */}
              <rect x="40" y="26" width="5" height="22" fill={buildingMid} />
              <rect x="45" y="18" width="5" height="30" fill={buildingMain} />
              <rect x="50" y="10" width="5" height="38" fill={buildingMain} />
              {/* Subtle sunlit/moonlit vertical facet edge on Landmark 81 */}
              <rect x="50" y="10" width="1.2" height="38" fill={buildingHighlight} fillOpacity={isDay ? 0.55 : 0.35} />
              <rect x="55" y="21" width="5" height="27" fill={buildingMid} />
              <rect x="60" y="30" width="4" height="18" fill={buildingBack} />
              {/* Landmark 81 Spire */}
              <line x1="52.5" y1="10" x2="52.5" y2="3" stroke="#E34510" strokeWidth="1.5" />
              <circle cx="52.5" cy="3" r={isNight ? 2 : 1.7} fill="#E34510" />
              {isNight && <circle cx="52.5" cy="3" r="4.5" fill="#E34510" fillOpacity="0.28" />}

              {/* Ba Son / Thu Thiem Cable-Stayed Bridge */}
              <path d="M90 48L98 16L106 48" stroke={bridgePylon} strokeWidth="1.5" />
              <line x1="98" y1="16" x2="74" y2="48" stroke={bridgeCable} strokeOpacity="0.6" strokeWidth="0.8" />
              <line x1="98" y1="16" x2="82" y2="48" stroke={bridgeCable} strokeOpacity="0.65" strokeWidth="0.8" />
              <line x1="98" y1="16" x2="114" y2="48" stroke="#E34510" strokeOpacity={isNight ? 0.85 : 0.72} strokeWidth="0.85" />
              <line x1="98" y1="16" x2="122" y2="48" stroke="#E34510" strokeOpacity={isNight ? 0.7 : 0.55} strokeWidth="0.85" />

              {/* Bitexco Financial Tower (Lotus silhouette + iconic helipad) */}
              <path d="M118 48L121 19Q124 14 128 19L130 48Z" fill={buildingMain} />
              <path
                d="M121 19L119.5 48"
                stroke={buildingHighlight}
                strokeOpacity={isDay ? 0.5 : 0.28}
                strokeWidth="0.8"
              />
              {/* Helipad jutting out */}
              <rect x="128" y="25" width="7" height="2" rx="1" fill="#E34510" />

              {/* Nighttime illuminated city windows */}
              {isNight &&
                NIGHT_WINDOWS.map((w, idx) => (
                  <rect
                    key={`win-${idx}`}
                    x={w.x}
                    y={w.y}
                    width="1.4"
                    height="1.4"
                    fill={idx % 4 === 0 ? '#E34510' : '#FEF3C7'}
                    fillOpacity={idx % 3 === 0 ? 0.9 : 0.65}
                  />
                ))}

              {/* Saigon River water band + phase-accurate reflections */}
              <rect x="0" y="48" width="180" height="12" fill={`url(#${waterGradId})`} />
              <line x1="0" y1="48" x2="180" y2="48" stroke={riverLine} strokeOpacity="0.55" strokeWidth="0.9" />

              {/* Moon/Sun reflection shimmer on river */}
              <rect
                x={(isNight ? moonX : sunX) - 6}
                y="51.2"
                width="12"
                height="1.4"
                rx="0.7"
                fill={isNight ? '#F8FAFC' : '#FEF08A'}
                fillOpacity={isNight ? 0.5 : 0.72}
              />
              <rect
                x={(isNight ? moonX : sunX) - 3.5}
                y="54.6"
                width="7"
                height="1.2"
                rx="0.6"
                fill={isNight ? '#CBD5E1' : '#FFFFFF'}
                fillOpacity={isNight ? 0.35 : 0.55}
              />

              {/* Skyline reflection ripples */}
              {[18, 32, 46, 52, 58, 76, 98, 122, 136, 152, 164].map((x, idx) => (
                <rect
                  key={`r-${x}`}
                  x={x}
                  y={idx % 2 === 0 ? 52 : 55.2}
                  width={x === 52 || x === 122 ? 9 : 4}
                  height="1.3"
                  fill={
                    x === 52 || x === 122
                      ? '#E34510'
                      : isDay
                      ? '#E0F2FE'
                      : isTwilight
                      ? '#FDBA74'
                      : '#94A3B8'
                  }
                  fillOpacity={x === 52 || x === 122 ? (isDay ? 0.65 : 0.9) : 0.4}
                />
              ))}
            </svg>

            {/* Top-left real-time live dot or subtle preview badge */}
            {previewMode === 'live' ? (
              <span className="absolute top-1.5 left-1.5 flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E34510] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E34510]" />
              </span>
            ) : (
              <span
                className="absolute top-1 left-1 font-mono-label text-[7px] font-bold uppercase tracking-[0.14em] px-1 py-[1px] bg-black/75 border border-[#E34510]/70"
                style={{ color: '#FFFFFF' }}
              >
                {previewMode === 'night'
                  ? lang === 'vi'
                    ? 'ĐÊM'
                    : 'NIGHT'
                  : lang === 'vi'
                  ? 'NGÀY'
                  : 'DAY'}
              </span>
            )}
          </button>

          {/* Right telemetry info */}
          <div className="min-w-0 flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3F4F6]">
                SAIGON · SGN
              </span>
              <span className="inline-flex items-center gap-1 font-mono-label text-[9px] uppercase tracking-[0.12em] px-1.5 py-0.5 bg-[#E34510]/15 text-[#E34510] border border-[#E34510]/40 tabular-nums">
                {isNight ? (
                  <Moon className="w-2.5 h-2.5 shrink-0" />
                ) : (
                  <Sun className="w-2.5 h-2.5 shrink-0" />
                )}
                <span>{displayTime.clockShort}</span>
                <span className="opacity-70">GMT+7</span>
              </span>
            </div>
            <p className="font-mono-label text-[10px] tracking-[0.08em] text-[#BDBDBD] tabular-nums">
              10.7769° N, 106.7009° E
            </p>
            <p className="font-mono-label text-[9px] uppercase tracking-[0.15em] text-[#666666] truncate">
              {phaseLabel} · {lang === 'vi' ? 'HOẠT ĐỘNG TOÀN QUỐC' : 'AVAILABLE NATIONWIDE'}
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

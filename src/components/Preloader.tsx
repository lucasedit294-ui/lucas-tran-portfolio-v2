import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LucasLogo } from './LucasLogo'

interface PreloaderProps {
  /** Increment key to replay the camcorder loader on demand */
  replayKey?: number
}

function formatClock(date: Date) {
  const h = String(date.getHours()).padStart(2, '0')
  const m = String(date.getMinutes()).padStart(2, '0')
  const s = String(date.getSeconds()).padStart(2, '0')
  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  const mo = monthNames[date.getMonth()]
  const d = String(date.getDate()).padStart(2, '0')
  const y = date.getFullYear()
  return {
    time: `${h} : ${m} : ${s}`,
    date: `${mo}. ${d} ${y}`,
  }
}

const PRELOADER_SESSION_KEY = 'lucas_preloader_seen'

function shouldSkipInitialPreloader(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('autostart') === '1') return true
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markPreloaderSeen() {
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1')
  } catch {
    // ignore storage errors in restricted contexts
  }
}

/**
 * Camcorder Viewfinder HUD Preloader inspired by AntiAntiArt.com,
 * customized with Lucas Tran's Sony FX3 camera telemetry & #E34510 orange accent.
 */
export const Preloader: React.FC<PreloaderProps> = ({ replayKey = 0 }) => {
  const [visible, setVisible] = useState(() => replayKey > 0 || !shouldSkipInitialPreloader())
  const [now, setNow] = useState(() => new Date())
  const [glitchPhase, setGlitchPhase] = useState(true)

  useEffect(() => {
    if (replayKey === 0 && shouldSkipInitialPreloader()) {
      setVisible(false)
      return
    }

    markPreloaderSeen()
    setVisible(true)
    setGlitchPhase(true)

    const tick = window.setInterval(() => setNow(new Date()), 250)
    const settleGlitch = window.setTimeout(() => setGlitchPhase(false), 1250)
    const closeTimer = window.setTimeout(() => setVisible(false), 2150)

    return () => {
      window.clearInterval(tick)
      window.clearTimeout(settleGlitch)
      window.clearTimeout(closeTimer)
    }
  }, [replayKey])

  const { time, date } = formatClock(now)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`camcorder-loader-${replayKey}`}
          data-testid="camcorder-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] bg-black text-[#F3F4F6] overflow-hidden cursor-pointer select-none"
          aria-label="Loading Lucas Tran Portfolio"
        >
          {/* Subtle VHS horizontal scanlines */}
          <div className="camcorder-scanlines absolute inset-0 pointer-events-none" />

          {/* Expanding 16:9 aperture curtain on exit */}
          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            exit={{
              scale: 1.18,
              opacity: 0,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative w-full h-full flex flex-col justify-between p-5 sm:p-8 md:p-10 font-mono-label"
          >
            {/* Outer subtle viewfinder corner brackets */}
            <div className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-9">
              <span className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#F3F4F6]/65" />
              <span className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-[#F3F4F6]/65" />
              <span className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-[#F3F4F6]/65" />
              <span className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#F3F4F6]/65" />
            </div>

            {/* TOP TELEMETRY ROW */}
            <div className="relative z-10 flex items-start justify-between text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#E34510] animate-pulse" />
                  <span className="text-[#F3F4F6] font-bold">REC</span>
                  <span className="text-[#666666]">|</span>
                  <span className="text-[#BDBDBD]">CAM 01</span>
                </div>
                <span className="text-[#666666] text-[9px] sm:text-[10px]">
                  LUCAS TRAN PRODUCTIONS
                </span>
              </div>

              <div className="flex items-center gap-3 text-[#BDBDBD]">
                <span className="border border-[#F3F4F6]/45 px-2 py-0.5 text-[9px] sm:text-[10px]">
                  16:9
                </span>
                {/* Minimal camera battery indicator */}
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="text-[9px] text-[#666666] hidden sm:inline">94%</span>
                  <div className="relative w-6 h-3 border border-[#F3F4F6]/60 p-[2px] flex items-center">
                    <div className="h-full w-[88%] bg-[#E34510]" />
                    <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-1.5 bg-[#F3F4F6]/60" />
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER STAGE: PLAY marker + Chromatic Glitch Logo */}
            <div className="relative z-10 flex items-center justify-center flex-1">
              {/* Mid-left PLAY label (AntiAntiArt signature) */}
              <div className="hidden sm:flex items-center gap-2 absolute left-1 md:left-3 text-[11px] tracking-[0.24em] uppercase text-[#F3F4F6]">
                <span className="text-[#E34510]">▶</span>
                <span>PLAY</span>
              </div>

              {/* Center crosshair frame + RGB/Orange split logo */}
              <div className="relative flex flex-col items-center gap-5">
                <div className="relative">
                  {/* Subtle chromatic offset ghost layers during glitch phase */}
                  {glitchPhase && (
                    <>
                      <div
                        className="absolute inset-0 opacity-65 pointer-events-none camcorder-glitch-left"
                        style={{ filter: 'hue-rotate(170deg) saturate(1.8)' }}
                        aria-hidden="true"
                      >
                        <LucasLogo className="w-20 h-20 sm:w-24 sm:h-24" />
                      </div>
                      <div
                        className="absolute inset-0 opacity-65 pointer-events-none camcorder-glitch-right"
                        style={{ filter: 'hue-rotate(-20deg) saturate(2)' }}
                        aria-hidden="true"
                      >
                        <LucasLogo className="w-20 h-20 sm:w-24 sm:h-24" />
                      </div>
                    </>
                  )}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <LucasLogo className="w-20 h-20 sm:w-24 sm:h-24" />
                  </motion.div>
                </div>

                {/* Tiny center crosshair text */}
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <div className="text-[13px] sm:text-[15px] font-bold tracking-[0.34em] uppercase">
                    <span className="text-[#F3F4F6]">LUCAS</span>{' '}
                    <span className="text-[#E34510]">TRAN</span>
                  </div>
                  <div className="text-[9px] tracking-[0.26em] uppercase text-[#666666]">
                    {glitchPhase ? 'INITIALIZING REEL...' : 'READY · CLICK TO ENTER'}
                  </div>
                </div>
              </div>

              {/* Mid-right minimal audio level bars */}
              <div
                className="hidden sm:flex items-end gap-[3px] absolute right-1 md:right-3 h-7"
                aria-hidden="true"
              >
                {[0.45, 0.85, 0.6, 1, 0.5].map((h, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ scaleY: [0.25, h, 0.35, h * 0.8, 0.25] }}
                    transition={{
                      duration: 0.9 + idx * 0.12,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ originY: 1 }}
                    className={`w-[2px] h-full ${idx === 3 ? 'bg-[#E34510]' : 'bg-[#F3F4F6]/65'}`}
                  />
                ))}
              </div>
            </div>

            {/* BOTTOM TELEMETRY ROW (Real clock + Sony FX3 specs) */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-[#BDBDBD]">
              <div className="flex items-center gap-4">
                <span className="text-[#F3F4F6] font-bold tabular-nums">{time}</span>
                <span className="text-[#666666]">{date}</span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#BDBDBD]">
                <span>FX3</span>
                <span className="text-[#E34510]">•</span>
                <span>F2.8</span>
                <span>ISO 800</span>
                <span>1/50</span>
                <span className="text-[#F3F4F6] font-bold">4K</span>
                <span>24FPS</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import React, { useEffect, useState } from 'react'
import { Maximize2, Minimize2, RotateCcw } from 'lucide-react'

interface LiveHudBarProps {
  onReplayLoader: () => void
}

function getSaigonTime(date: Date) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date)
  } catch {
    const h = String(date.getHours()).padStart(2, '0')
    const m = String(date.getMinutes()).padStart(2, '0')
    const s = String(date.getSeconds()).padStart(2, '0')
    return `${h}:${m}:${s}`
  }
}

/**
 * Minimal persistent bottom HUD strip inspired by AntiAntiArt.com:
 * Copyright left · Fullscreen toggle & Replay HUD · Live Saigon ICT clock right.
 */
export const LiveHudBar: React.FC<LiveHudBarProps> = ({ onReplayLoader }) => {
  const [time, setTime] = useState(() => getSaigonTime(new Date()))
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getSaigonTime(new Date())), 1000)
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('fullscreenchange', onFsChange)
    }
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // Ignore fullscreen denial in restricted browsers
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none hidden md:flex items-center justify-between px-8 py-3 font-mono-label text-[10px] tracking-[0.2em] uppercase text-[#BDBDBD]/80">
      {/* Left: © + quick tools */}
      <div className="pointer-events-auto flex items-center gap-4">
        <span className="text-[#666666]">© {new Date().getFullYear()}</span>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex items-center gap-1.5 text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
          title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
          aria-label="Toggle fullscreen"
        >
          {isFullscreen ? (
            <Minimize2 className="w-3.5 h-3.5" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5" />
          )}
          <span className="hidden lg:inline">{isFullscreen ? 'EXIT FS' : 'FS'}</span>
        </button>
        <button
          type="button"
          onClick={onReplayLoader}
          className="inline-flex items-center gap-1.5 text-[#666666] hover:text-[#E34510] transition-colors cursor-pointer"
          title="Xem lại màn hình Loading HUD"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden lg:inline">CAM HUD</span>
        </button>
      </div>

      {/* Right: Live Saigon clock (kept clear of back-to-top button at right-7 bottom-7) */}
      <div className="pr-14 flex items-center gap-2 tabular-nums">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E34510] animate-pulse" />
        <span className="text-[#F3F4F6]">{time}</span>
        <span className="text-[#666666]">ICT</span>
      </div>
    </div>
  )
}

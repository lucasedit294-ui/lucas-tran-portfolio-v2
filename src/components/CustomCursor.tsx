import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Custom Editorial Cursor inspired by AntiAntiArt.com ("Watch |").
 * Activates on elements with `data-cursor="WATCH"` (or any custom label).
 * Disabled automatically on touch devices.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const x = useSpring(mouseX, { stiffness: 520, damping: 38, mass: 0.4 })
  const y = useSpring(mouseY, { stiffness: 520, damping: 38, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return
    setEnabled(true)

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest?.('[data-cursor]') as HTMLElement | null
      setLabel(cursorEl ? cursorEl.getAttribute('data-cursor') : null)
    }

    const onLeave = () => {
      setVisible(false)
      setLabel(null)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [mouseX, mouseY, visible])

  if (!enabled) return null

  return (
    <motion.div
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="fixed top-0 left-0 z-[95] pointer-events-none hidden md:flex items-center justify-center"
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        {visible && label ? (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/88 border border-[#E34510] backdrop-blur-sm shadow-lg"
          >
            <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.22em] text-[#F3F4F6]">
              {label}
            </span>
            <span className="inline-block w-[2px] h-3 bg-[#E34510] animate-pulse" />
          </motion.div>
        ) : visible ? (
          <motion.div
            key="dot"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.85, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className="w-2 h-2 rounded-full bg-[#E34510]"
          />
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}

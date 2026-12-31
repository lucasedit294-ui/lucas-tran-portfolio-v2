import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SITE_INFO, VISUAL_GALLERY } from '../data/site'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

export const GalleryPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const activeItem = selectedIndex !== null ? VISUAL_GALLERY[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) =>
          i === null ? null : (i - 1 + VISUAL_GALLERY.length) % VISUAL_GALLERY.length
        )
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % VISUAL_GALLERY.length))
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedIndex])

  return (
    <div className="pt-[110px] md:pt-[148px] pb-24 px-4 md:px-10 max-w-[1440px] mx-auto">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_CINEMA }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#313131] pb-8 mb-8 px-1"
      >
        <div>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#666666] mb-3">
            BEHIND THE SCENES · ON SET · GEAR COLLECTION
          </p>
          <h1 className="text-[44px] sm:text-[60px] md:text-[76px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#F3F4F6]">VISUAL</span>{' '}
            <span className="text-[#E34510]">GALLERY</span>
          </h1>
        </div>
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#BDBDBD]">
          <span className="text-[#E34510] font-bold">
            {String(VISUAL_GALLERY.length).padStart(2, '0')}
          </span>{' '}
          FRAMES · {SITE_INFO.location}
        </p>
      </motion.div>

      {/* Full Responsive Collection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-[6px]">
        {VISUAL_GALLERY.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            data-cursor="VIEW"
            onClick={() => setSelectedIndex(idx)}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.4, delay: Math.min((idx % 3) * 0.04, 0.12), ease: EASE_CINEMA }}
            className="group relative aspect-square bg-[#050505] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
          >
            <img
              src={item.image}
              alt={item.caption}
              loading="lazy"
              className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 text-left">
              <span className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#F3F4F6] truncate pr-2">
                {item.caption}
              </span>
              <span className="font-mono-label text-[10px] text-[#E34510] shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[95] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="fixed top-5 right-5 md:top-7 md:right-8 z-20 inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#F3F4F6] hover:text-[#E34510] cursor-pointer"
              aria-label="Đóng ảnh"
            >
              <span className="hidden sm:inline">CLOSE</span>
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex(
                  (selectedIndex - 1 + VISUAL_GALLERY.length) % VISUAL_GALLERY.length
                )
              }}
              className="fixed left-3 md:left-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#313131] bg-black/75 flex items-center justify-center text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] cursor-pointer"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((selectedIndex + 1) % VISUAL_GALLERY.length)
              }}
              className="fixed right-3 md:right-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#313131] bg-black/75 flex items-center justify-center text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] cursor-pointer"
              aria-label="Ảnh tiếp"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[1100px] w-full flex flex-col items-center gap-4"
            >
              <img
                src={activeItem.image}
                alt={activeItem.caption}
                className="max-h-[76vh] max-w-full object-contain border border-[#313131]"
              />
              <div className="w-full flex items-center justify-between gap-4 font-mono-label text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#F3F4F6] truncate">{activeItem.caption}</span>
                <span className="text-[#E34510] shrink-0 tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(VISUAL_GALLERY.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

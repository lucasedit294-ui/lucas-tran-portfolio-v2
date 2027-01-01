import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, Shuffle, X } from 'lucide-react'
import { SITE_INFO, VISUAL_GALLERY } from '../data/site'
import { usePreferences } from '../context/PreferencesContext'
import { shuffleGalleryItems, splitIntoMarqueeRows } from '../utils/galleryShuffle'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

export const GalleryPage: React.FC = () => {
  const { lang } = usePreferences()
  const [items, setItems] = useState(() => shuffleGalleryItems(VISUAL_GALLERY))
  const [isPaused, setIsPaused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const activeItem = selectedIndex !== null ? items[selectedIndex] : null

  const [rowA, rowB] = useMemo(() => splitIntoMarqueeRows(items), [items])

  const handleShuffle = () => {
    setSelectedIndex(null)
    setItems((prev) => shuffleGalleryItems(prev))
  }

  useEffect(() => {
    if (selectedIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length))
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % items.length))
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedIndex, items.length])

  return (
    <div className="pt-[98px] md:pt-[148px] pb-20 md:pb-24 px-3.5 sm:px-4 md:px-10 max-w-[1440px] mx-auto">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_CINEMA }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 border-b border-[#313131] pb-6 sm:pb-8 mb-6 sm:mb-8 px-0.5 sm:px-1"
      >
        <div>
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#666666] mb-2 sm:mb-3">
            {lang === 'vi'
              ? 'HẬU TRƯỜNG · HIỆN TRƯỜNG · BỘ SƯU TẬP THIẾT BỊ · TỰ CUỘN NGẪU NHIÊN'
              : 'BEHIND THE SCENES · ON SET · GEAR ARCHIVE · SHUFFLED AUTO-REEL'}
          </p>
          <h1 className="text-[36px] sm:text-[60px] md:text-[76px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'THƯ' : 'VISUAL'}</span>{' '}
            <span className="text-[#E34510]">{lang === 'vi' ? 'VIỆN' : 'GALLERY'}</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#313131] hover:border-[#E34510] font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'XÁO TRỘN NGẪU NHIÊN' : 'SHUFFLE FRAMES'}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#313131] hover:border-[#E34510] font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 text-[#E34510]" />
            ) : (
              <Pause className="w-3.5 h-3.5 text-[#E34510]" />
            )}
            <span>
              {isPaused
                ? lang === 'vi'
                  ? 'TIẾP TỤC CUỘN'
                  : 'RESUME REEL'
                : lang === 'vi'
                ? 'TẠM DỪNG CUỘN'
                : 'PAUSE REEL'}
            </span>
          </button>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#BDBDBD]">
            <span className="text-[#E34510] font-bold">
              {String(items.length).padStart(2, '0')}
            </span>{' '}
            {lang === 'vi' ? 'KHUNG HÌNH' : 'FRAMES'} · {SITE_INFO.location}
          </p>
        </div>
      </motion.div>

      {/* Auto-Scrolling Randomized BTS Filmstrip */}
      <div className="mb-12 space-y-3 brand-marquee-mask overflow-hidden">
        <div
          data-testid="gallery-auto-strip-1"
          className={`bts-marquee-left gap-3 ${isPaused ? 'bts-marquee-paused' : ''}`}
        >
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-3 shrink-0 pr-3">
              {rowA.map((item) => {
                const idxInItems = items.findIndex((x) => x.id === item.id)
                return (
                  <button
                    key={`ga1-${dupIdx}-${item.id}`}
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedIndex(idxInItems)}
                    className="group relative w-[166px] sm:w-[290px] md:w-[340px] aspect-[16/10] bg-[#080808] border border-[#313131] hover:border-[#E34510] overflow-hidden cursor-pointer shrink-0 transition-colors"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[radial-gradient(circle_at_center,_rgba(227,69,16,0.12),_transparent_70%)]"
                    >
                      <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                        BTS · {String(idxInItems + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#666666] line-clamp-2">
                        {item.caption}
                      </span>
                    </div>
                    <img
                      src={item.image}
                      alt={item.caption}
                      loading="lazy"
                      onError={(e) =>
                        handleMediaErrorWithFlatFallback(e, (img) => {
                          img.style.display = 'none'
                        })
                      }
                      className="relative z-[1] w-full h-full object-cover grayscale-[14%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 text-left">
                      <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#F3F4F6] truncate pr-2">
                        {item.caption}
                      </span>
                      <span className="font-mono-label text-[10px] text-[#E34510] shrink-0 tabular-nums">
                        {String(idxInItems + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          ))}
        </div>

        <div
          data-testid="gallery-auto-strip-2"
          className={`bts-marquee-right gap-3 ${isPaused ? 'bts-marquee-paused' : ''}`}
        >
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-3 shrink-0 pr-3">
              {rowB.map((item) => {
                const idxInItems = items.findIndex((x) => x.id === item.id)
                return (
                  <button
                    key={`ga2-${dupIdx}-${item.id}`}
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedIndex(idxInItems)}
                    className="group relative w-[166px] sm:w-[290px] md:w-[340px] aspect-[16/10] bg-[#080808] border border-[#313131] hover:border-[#E34510] overflow-hidden cursor-pointer shrink-0 transition-colors"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[radial-gradient(circle_at_center,_rgba(227,69,16,0.12),_transparent_70%)]"
                    >
                      <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                        BTS · {String(idxInItems + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#666666] line-clamp-2">
                        {item.caption}
                      </span>
                    </div>
                    <img
                      src={item.image}
                      alt={item.caption}
                      loading="lazy"
                      onError={(e) =>
                        handleMediaErrorWithFlatFallback(e, (img) => {
                          img.style.display = 'none'
                        })
                      }
                      className="relative z-[1] w-full h-full object-cover grayscale-[14%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 text-left">
                      <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#F3F4F6] truncate pr-2">
                        {item.caption}
                      </span>
                      <span className="font-mono-label text-[10px] text-[#E34510] shrink-0 tabular-nums">
                        {String(idxInItems + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Shuffled Archive Grid Header */}
      <div className="flex items-baseline justify-between gap-4 mb-5 px-1 border-t border-[#313131] pt-6">
        <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#E34510]">
          {lang === 'vi'
            ? 'TOÀN BỘ KHUNG HÌNH HẬU TRƯỜNG (ĐÃ TRỘN NGẪU NHIÊN)'
            : 'COMPLETE BTS ARCHIVE (RANDOMIZED ORDER)'}
        </p>
        <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#666666]">
          {lang === 'vi' ? 'BẤM ĐỂ PHÓNG TO' : 'CLICK TO EXPAND'}
        </p>
      </div>

      {/* Full Responsive Shuffled Collection Grid — 3-col contact sheet on mobile, 4-col on desktop */}
      <div
        data-testid="gallery-archive-grid"
        className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-[6px]"
      >
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            data-cursor="VIEW"
            onClick={() => setSelectedIndex(idx)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.35, delay: Math.min((idx % 4) * 0.03, 0.1), ease: EASE_CINEMA }}
            className="group relative aspect-square bg-[#050505] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#080808] border border-[#313131]/60"
            >
              <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                BTS · {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#666666] line-clamp-2">
                {item.caption}
              </span>
            </div>
            <img
              src={item.image}
              alt={item.caption}
              loading="lazy"
              onError={(e) =>
                handleMediaErrorWithFlatFallback(e, (img) => {
                  img.style.display = 'none'
                })
              }
              className="relative z-[1] w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/75 via-transparent to-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 text-left">
              <span className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#F3F4F6] truncate pr-2">
                {item.caption}
              </span>
              <span className="font-mono-label text-[10px] text-[#E34510] shrink-0 tabular-nums">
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
              aria-label={lang === 'vi' ? 'Đóng ảnh' : 'Close photo'}
            >
              <span className="hidden sm:inline">{lang === 'vi' ? 'ĐÓNG' : 'CLOSE'}</span>
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
              }}
              className="fixed left-3 md:left-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#313131] bg-black/75 flex items-center justify-center text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] cursor-pointer"
              aria-label={lang === 'vi' ? 'Ảnh trước' : 'Previous photo'}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((selectedIndex + 1) % items.length)
              }}
              className="fixed right-3 md:right-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-[#313131] bg-black/75 flex items-center justify-center text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] cursor-pointer"
              aria-label={lang === 'vi' ? 'Ảnh tiếp' : 'Next photo'}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[1100px] w-full flex flex-col items-center gap-4"
            >
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.caption}
                onError={(e) => handleMediaErrorWithFlatFallback(e)}
                className="max-h-[76vh] max-w-full object-contain border border-[#313131]"
              />
              <div className="w-full flex items-center justify-between gap-4 font-mono-label text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#F3F4F6] truncate">{activeItem.caption}</span>
                <span className="text-[#E34510] shrink-0 tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

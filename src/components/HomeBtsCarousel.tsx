import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, Shuffle } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO, VISUAL_GALLERY } from '../data/site'
import { shuffleGalleryItems, splitIntoMarqueeRows } from '../utils/galleryShuffle'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface HomeBtsCarouselProps {
  onOpenGallery: () => void
  onOpenGear: () => void
}

export const HomeBtsCarousel: React.FC<HomeBtsCarouselProps> = ({
  onOpenGallery,
  onOpenGear,
}) => {
  const { lang } = usePreferences()
  const [shuffledItems, setShuffledItems] = useState(() => shuffleGalleryItems(VISUAL_GALLERY))
  const [isPaused, setIsPaused] = useState(false)

  const [topRow, bottomRow] = useMemo(() => splitIntoMarqueeRows(shuffledItems), [shuffledItems])

  const handleReshuffle = () => {
    setShuffledItems((prev) => shuffleGalleryItems(prev))
  }

  return (
    <section
      id="gallery"
      data-testid="home-bts-section"
      className="py-10 md:py-24 max-w-[1440px] mx-auto px-3.5 sm:px-4 md:px-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 px-0.5 sm:px-1">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_CINEMA }}
        >
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-1.5 sm:mb-2">
            [ {lang === 'vi' ? 'THƯ VIỆN · TỰ CUỘN NGẪU NHIÊN' : 'GALLERY · RANDOM AUTO-REEL'} ·{' '}
            {VISUAL_GALLERY.length} {lang === 'vi' ? 'KHUNG HÌNH' : 'FRAMES'} ]
          </p>
          <h2 className="text-[28px] sm:text-[42px] md:text-[48px] font-bold uppercase leading-[1.02] tracking-[-0.02em]">
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'THƯ VIỆN' : 'VISUAL'}</span>{' '}
            <span className="text-[#E34510]">{lang === 'vi' ? 'HẬU TRƯỜNG' : 'GALLERY'}</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReshuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#313131] hover:border-[#E34510] font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'XÁO TRỘN' : 'SHUFFLE'}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#313131] hover:border-[#E34510] font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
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
                  : 'RESUME'
                : lang === 'vi'
                ? 'TẠM DỪNG'
                : 'PAUSE'}
            </span>
          </button>
        </div>
      </div>

      <p className="px-1 mb-6 font-mono-label text-[10.5px] uppercase tracking-[0.16em] text-[#666666]">
        @LUCAS.TRAN ·{' '}
        {lang === 'vi'
          ? 'RÊ CHUỘT ĐỂ DỪNG · BẤM ẢNH ĐỂ MỞ THƯ VIỆN ĐẦY ĐỦ'
          : 'HOVER TO PAUSE · CLICK ANY FRAME FOR FULL GALLERY'}{' '}
        {lang === 'vi' ? 'SÀI GÒN, VIỆT NAM' : SITE_INFO.location}
      </p>

      {/* Dual opposing auto-scrolling randomized BTS filmstrips */}
      <div className="space-y-3 brand-marquee-mask overflow-hidden">
        <div
          data-testid="home-bts-row-1"
          className={`bts-marquee-left gap-3 ${isPaused ? 'bts-marquee-paused' : ''}`}
        >
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-3 shrink-0 pr-3">
              {topRow.map((item) => (
                <button
                  key={`r1-${dupIdx}-${item.id}`}
                  type="button"
                  data-cursor="VIEW"
                  onClick={onOpenGallery}
                  className="group relative w-[152px] sm:w-[250px] md:w-[285px] aspect-[4/3] bg-[#080808] border border-[#313131]/70 hover:border-[#E34510] overflow-hidden cursor-pointer shrink-0 transition-colors"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[radial-gradient(circle_at_center,_rgba(227,69,16,0.12),_transparent_70%)]"
                  >
                    <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                      BTS ARCHIVE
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
                    className="relative z-[1] w-full h-full object-cover grayscale-[18%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 text-left">
                    <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#F3F4F6] truncate">
                      {item.caption}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div
          data-testid="home-bts-row-2"
          className={`bts-marquee-right gap-3 ${isPaused ? 'bts-marquee-paused' : ''}`}
        >
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-3 shrink-0 pr-3">
              {bottomRow.map((item) => (
                <button
                  key={`r2-${dupIdx}-${item.id}`}
                  type="button"
                  data-cursor="VIEW"
                  onClick={onOpenGallery}
                  className="group relative w-[152px] sm:w-[250px] md:w-[285px] aspect-[4/3] bg-[#080808] border border-[#313131]/70 hover:border-[#E34510] overflow-hidden cursor-pointer shrink-0 transition-colors"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[radial-gradient(circle_at_center,_rgba(227,69,16,0.12),_transparent_70%)]"
                  >
                    <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                      BTS ARCHIVE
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
                    className="relative z-[1] w-full h-full object-cover grayscale-[18%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 text-left">
                    <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#F3F4F6] truncate">
                      {item.caption}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-4">
        <button
          type="button"
          onClick={onOpenGallery}
          className="px-3 sm:px-6 py-2.5 border border-[#313131] hover:border-[#E34510] text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer text-center"
        >
          {lang === 'vi'
            ? `THƯ VIỆN (${VISUAL_GALLERY.length}) →`
            : `GALLERY (${VISUAL_GALLERY.length}) →`}
        </button>
        <button
          type="button"
          onClick={onOpenGear}
          className="px-3 sm:px-6 py-2.5 bg-[#E34510] hover:bg-[#f25924] text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-white transition-colors cursor-pointer text-center"
        >
          {lang === 'vi' ? 'THIẾT BỊ & DỊCH VỤ' : 'GEAR & SERVICES'}
        </button>
      </div>
    </section>
  )
}

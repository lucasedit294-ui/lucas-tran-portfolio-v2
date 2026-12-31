import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Check, Film, Link2 } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { PHOTO_ALBUMS, PHOTO_CATEGORIES, type PhotoAlbum, type PhotoCategory } from '../data/photos'
import { copyToClipboard } from '../utils/clipboard'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface PhotoPageProps {
  onGoVideo: () => void
  activeSlug: string | null
  onSelectSlug: (slug: string | null) => void
}

/**
 * Photography Portfolio Page preserving the viewing style of https://lucasteam.framer.photos/:
 * - Filter (All / Branding / Editorial / Digital / Art Direction) + Display Toggle (Grid / Stack)
 * - Album Detail View: Title + 4-col metadata -> Full-bleed Hero -> 2-col 1:1 square photo grid -> Prev / Next Album
 */
export const PhotoPage: React.FC<PhotoPageProps> = ({
  onGoVideo,
  activeSlug,
  onSelectSlug,
}) => {
  const { lang } = usePreferences()
  const [filter, setFilter] = useState<'All' | PhotoCategory>('All')
  const [viewMode, setViewMode] = useState<'grid' | 'stack'>('grid')
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    setCopiedLink(false)
  }, [activeSlug])

  const filteredAlbums = useMemo(() => {
    if (filter === 'All') return PHOTO_ALBUMS
    return PHOTO_ALBUMS.filter((a) => a.category === filter)
  }, [filter])

  const activeAlbum: PhotoAlbum | null = useMemo(
    () => (activeSlug ? PHOTO_ALBUMS.find((a) => a.slug === activeSlug) ?? null : null),
    [activeSlug]
  )

  const openAlbum = (slug: string) => {
    onSelectSlug(slug)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goPrevNext = (direction: -1 | 1) => {
    if (!activeAlbum) return
    const idx = PHOTO_ALBUMS.findIndex((a) => a.slug === activeAlbum.slug)
    const nextIdx = (idx + direction + PHOTO_ALBUMS.length) % PHOTO_ALBUMS.length
    openAlbum(PHOTO_ALBUMS[nextIdx].slug)
  }

  const handleCopyAlbumLink = async () => {
    await copyToClipboard(window.location.href)
    setCopiedLink(true)
    window.setTimeout(() => setCopiedLink(false), 3000)
  }

  // Album Detail View (exact lucasteam.framer.photos full-bleed hero + 2-col 1:1 grid style)
  if (activeAlbum) {
    const heroImage = activeAlbum.images[0]
    const squareImages = activeAlbum.images.slice(1)
    const idx = PHOTO_ALBUMS.findIndex((a) => a.slug === activeAlbum.slug)
    const prevAlbum = PHOTO_ALBUMS[(idx - 1 + PHOTO_ALBUMS.length) % PHOTO_ALBUMS.length]
    const nextAlbum = PHOTO_ALBUMS[(idx + 1) % PHOTO_ALBUMS.length]

    return (
      <div className="pt-[104px] md:pt-[136px] pb-24 max-w-[1440px] mx-auto">
        {/* Back button */}
        <div className="px-5 md:px-10 mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onSelectSlug(null)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'vi' ? 'TẤT CẢ ALBUM ẢNH' : 'ALL PHOTO ALBUMS'}</span>
          </button>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleCopyAlbumLink}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                copiedLink
                  ? 'border-[#E34510] text-[#E34510]'
                  : 'border-[#313131] text-[#BDBDBD] hover:border-[#E34510] hover:text-[#E34510]'
              }`}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>
                {copiedLink
                  ? lang === 'vi'
                    ? 'ĐÃ COPY LINK'
                    : 'LINK COPIED'
                  : lang === 'vi'
                    ? 'COPY LINK'
                    : 'COPY LINK'}
              </span>
            </button>
            <button
              type="button"
              onClick={onGoVideo}
              className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666] hover:text-[#E34510] transition-colors cursor-pointer"
            >
              <Film className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? 'CHUYỂN SANG VIDEO' : 'SWITCH TO VIDEO'}</span>
            </button>
          </div>
        </div>

        {/* Title + 4-column Metadata */}
        <motion.div
          key={activeAlbum.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_CINEMA }}
          className="px-5 md:px-10 mb-10"
        >
          <h1 className="text-[36px] sm:text-[52px] md:text-[68px] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F3F4F6] mb-8">
            {activeAlbum.title}
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-b border-[#313131] py-5 font-mono-label">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#666666] mb-1">
                {lang === 'vi' ? 'HẠNG MỤC' : 'CATEGORY'}
              </p>
              <p className="text-[12px] font-bold uppercase text-[#E34510]">{activeAlbum.category}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#666666] mb-1">STUDIO</p>
              <p className="text-[12px] font-bold uppercase text-[#F3F4F6]">LUCAS STUDIO</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#666666] mb-1">
                {lang === 'vi' ? 'SỐ LƯỢNG ẢNH' : 'FRAMES'}
              </p>
              <p className="text-[12px] font-bold uppercase text-[#F3F4F6]">
                {activeAlbum.totalCount
                  ? `${activeAlbum.totalCount} PHOTOS`
                  : `${String(activeAlbum.images.length).padStart(2, '0')} PHOTOS`}
              </p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#666666] mb-1">
                {lang === 'vi' ? 'NĂM' : 'YEAR'}
              </p>
              <p className="text-[12px] font-bold uppercase text-[#F3F4F6]">{activeAlbum.year}</p>
            </div>
          </div>

          {activeAlbum.driveFolderUrl && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                {lang === 'vi'
                  ? `Đang hiển thị ${activeAlbum.images.length} ảnh chọn lọc tiêu biểu`
                  : `Showing ${activeAlbum.images.length} curated highlights`}
              </p>
              <a
                href={activeAlbum.driveFolderUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-5 py-2.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] transition-colors"
              >
                <span>
                  {lang === 'vi'
                    ? `XEM TRỌN BỘ ${activeAlbum.totalCount ?? ''} ẢNH (DRIVE)`
                    : `FULL ${activeAlbum.totalCount ?? ''}-PHOTO FOLDER (DRIVE)`}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </motion.div>

        {/* Full-bleed Hero Image (ratio ~6:5 matching lucasteam.framer.photos) */}
        <div className="px-0 md:px-6 mb-6 md:mb-8">
          <div className="w-full aspect-[6/5] max-h-[82vh] bg-[#050505] overflow-hidden">
            <img
              src={heroImage}
              alt={activeAlbum.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 2-Column Square 1:1 Gallery (matching lucasteam.framer.photos, gap 24px on desktop, 2-col on mobile) */}
        {squareImages.length > 0 && (
          <div className="px-3 sm:px-4 md:px-8 grid grid-cols-2 gap-2.5 sm:gap-4 md:gap-6">
            {squareImages.map((src, i) => (
              <div
                key={src}
                className="w-full aspect-square bg-[#050505] overflow-hidden"
              >
                <img
                  src={src}
                  alt={`${activeAlbum.title} — ${i + 2}`}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        )}

        {/* Previous / Next Album Navigation */}
        <div className="mt-12 sm:mt-16 px-4 sm:px-5 md:px-10 pt-6 sm:pt-8 border-t border-[#313131] grid grid-cols-2 gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => goPrevNext(-1)}
            className="group flex flex-col items-start text-left cursor-pointer min-w-0"
          >
            <span className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#666666] inline-flex items-center gap-1 mb-1">
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              {lang === 'vi' ? 'ALBUM TRƯỚC' : 'PREVIOUS'}
            </span>
            <span className="text-[14px] sm:text-[18px] md:text-[22px] font-bold uppercase text-[#F3F4F6] group-hover:text-[#E34510] transition-colors line-clamp-2">
              {prevAlbum.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => goPrevNext(1)}
            className="group flex flex-col items-end text-right cursor-pointer min-w-0"
          >
            <span className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#666666] inline-flex items-center gap-1 mb-1">
              {lang === 'vi' ? 'ALBUM TIẾP' : 'NEXT'}
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </span>
            <span className="text-[14px] sm:text-[18px] md:text-[22px] font-bold uppercase text-[#F3F4F6] group-hover:text-[#E34510] transition-colors line-clamp-2">
              {nextAlbum.title}
            </span>
          </button>
        </div>
      </div>
    )
  }

  // Main Photography Index / Grid / Stack view
  return (
    <div className="pt-[98px] md:pt-[144px] pb-20 md:pb-24 px-3.5 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      {/* Discipline Switcher Pill (Video <-> Photography) */}
      <div className="mb-6 sm:mb-10 flex items-center justify-between flex-wrap gap-3 sm:gap-4">
        <div className="inline-flex items-center border border-[#313131] p-1 gap-1 bg-[#050505]">
          <button
            type="button"
            onClick={onGoVideo}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666] hover:text-[#F3F4F6] transition-colors cursor-pointer"
          >
            <Film className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'VIDEO / PHIM' : 'VIDEO / FILM'}</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] bg-[#E34510] text-white cursor-default"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'CHỤP ẢNH' : 'PHOTOGRAPHY'}</span>
          </button>
        </div>

        <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#666666]">
          LUCAS STUDIO · {PHOTO_ALBUMS.length} ALBUMS
        </p>
      </div>

      {/* Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_CINEMA }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 border-b border-[#313131] pb-6 sm:pb-10 mb-6 sm:mb-8"
      >
        <div>
          <h1 className="text-[36px] sm:text-[62px] md:text-[78px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#E34510]">PHOTO</span>{' '}
            <span className="text-[#F3F4F6]">STUDIO</span>
          </h1>
          <p className="mt-2.5 sm:mt-4 text-[14px] sm:text-[16px] md:text-[18px] text-[#BDBDBD] max-w-xl">
            {lang === 'vi'
              ? '“Trong nhiếp ảnh, hiểu con người quan trọng hơn là hiểu máy ảnh.”'
              : '“In photography, understanding people matters more than understanding the camera.”'}
          </p>
        </div>

        {/* Display Toggle: Grid / Stack (matching lucasteam.framer.photos) */}
        <div className="flex items-center gap-1 border border-[#313131] p-0.5 w-fit">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`px-3.5 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#E34510] text-white'
                : 'text-[#666666] hover:text-[#F3F4F6]'
            }`}
          >
            GRID
          </button>
          <button
            type="button"
            onClick={() => setViewMode('stack')}
            className={`px-3.5 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              viewMode === 'stack'
                ? 'bg-[#E34510] text-white'
                : 'text-[#666666] hover:text-[#F3F4F6]'
            }`}
          >
            STACK
          </button>
        </div>
      </motion.div>

      {/* Filter Bar — Single-row scrollable on mobile */}
      <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar items-center gap-x-5 sm:gap-x-6 gap-y-2 mb-6 sm:mb-10 pb-3.5 sm:pb-4 border-b border-[#313131]">
        {(['All', ...PHOTO_CATEGORIES] as const).map((cat) => {
          const count =
            cat === 'All'
              ? PHOTO_ALBUMS.length
              : PHOTO_ALBUMS.filter((a) => a.category === cat).length
          const active = filter === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`relative font-mono-label text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active ? 'text-[#F3F4F6] font-bold' : 'text-[#666666] hover:text-[#BDBDBD]'
              }`}
            >
              <span>{cat}</span>
              <sup
                className={`ml-1 text-[9px] tabular-nums ${
                  active ? 'text-[#E34510]' : 'text-[#444444]'
                }`}
              >
                {String(count).padStart(2, '0')}
              </sup>
              {active && (
                <motion.span
                  layoutId="photoFilterUnderline"
                  className="block absolute -bottom-[15px] sm:-bottom-[17px] left-0 right-0 h-[1px] bg-[#E34510]"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* GRID View (3 columns) vs STACK View (large typographic list like lucasteam.framer.photos) */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-2.5 gap-y-6 sm:gap-x-5 sm:gap-y-14">
          {filteredAlbums.map((album, idx) => (
            <motion.button
              key={album.slug}
              type="button"
              data-cursor="VIEW"
              onClick={() => openAlbum(album.slug)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min((idx % 3) * 0.05, 0.15), ease: EASE_CINEMA }}
              className="group text-left flex flex-col cursor-pointer focus:outline-none"
            >
              <div className="w-full aspect-[10/9] bg-[#050505] overflow-hidden mb-2 sm:mb-3.5 border border-[#313131]/60 group-hover:border-[#E34510] transition-colors">
                <img
                  src={album.cover}
                  alt={album.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2 sm:gap-3">
                <h2 className="text-[13px] sm:text-[18px] font-bold uppercase tracking-[0.01em] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors truncate">
                  {album.title}
                </h2>
                <span className="font-mono-label text-[8.5px] sm:text-[10px] text-[#666666] shrink-0">
                  {album.year}
                </span>
              </div>
              <div className="mt-0.5 sm:mt-1 flex items-center justify-between gap-1 font-mono-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#666666]">
                <span className="text-[#E34510] truncate">{album.category}</span>
                <span className="shrink-0">
                  {album.totalCount ? `${album.totalCount} IMG` : `${album.images.length} IMG`}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-[#313131] border-t border-b border-[#313131]">
          {filteredAlbums.map((album, idx) => (
            <button
              key={album.slug}
              type="button"
              data-cursor="VIEW"
              onClick={() => openAlbum(album.slug)}
              className="group w-full py-6 md:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:px-3 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono-label text-[11px] text-[#E34510] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[26px] sm:text-[36px] md:text-[46px] font-bold uppercase tracking-[-0.02em] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors truncate">
                  {album.title}
                </span>
              </div>
              <div className="flex items-center gap-5 shrink-0 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                <span>{album.category}</span>
                <span>{album.images.length} IMG</span>
                <span>{album.year}</span>
                <ArrowUpRight className="w-4 h-4 text-[#F3F4F6] group-hover:text-[#E34510] transition-colors" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

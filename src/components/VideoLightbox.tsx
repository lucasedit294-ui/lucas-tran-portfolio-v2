import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  Play,
  X,
} from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import type { ProjectItem } from '../data/projects'
import { copyToClipboard } from '../utils/clipboard'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'
import { getProjectCreditSheet } from '../utils/projectCredits'
import { parseVideoUrl } from '../utils/video'

interface VideoLightboxProps {
  project: ProjectItem | null
  initialTrackIndex?: number
  initialImageIndex?: number
  initialLedMode?: 'wall' | 'single'
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  hasMultiple: boolean
  onBookSimilar?: (project: ProjectItem) => void
}

export const VideoLightbox: React.FC<VideoLightboxProps> = ({
  project,
  initialTrackIndex = 0,
  initialImageIndex = 0,
  initialLedMode,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
  onBookSimilar,
}) => {
  const { lang } = usePreferences()
  const [activeTrackIndex, setActiveTrackIndex] = useState(initialTrackIndex)
  const [activeImageIndex, setActiveImageIndex] = useState(initialImageIndex)
  const [ledMode, setLedMode] = useState<'wall' | 'single'>('wall')
  const [filmMediaTab, setFilmMediaTab] = useState<'poster' | 'trailer'>('poster')
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    setActiveTrackIndex(initialTrackIndex)
    setActiveImageIndex(initialImageIndex)
    setLedMode(initialLedMode ?? (project?.ledWall ? 'wall' : 'single'))
    setFilmMediaTab('poster')
    setCopiedLink(false)
  }, [project?.id, project?.ledWall, initialTrackIndex, initialImageIndex, initialLedMode])

  const handleCopyShareLink = async () => {
    await copyToClipboard(window.location.href)
    setCopiedLink(true)
    window.setTimeout(() => setCopiedLink(false), 3000)
  }

  useEffect(() => {
    setFilmMediaTab('poster')
  }, [activeImageIndex])

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev()
      if (e.key === 'ArrowRight' && hasMultiple) onNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, onPrev, onNext, hasMultiple])

  const hasImages = Boolean(project?.images && project.images.length > 0)
  const tracks = project?.tracks ?? []
  const currentTrack = tracks[activeTrackIndex]
  const currentVideoUrl = currentTrack?.videoUrl || project?.videoUrl || ''
  const parsed = project && !hasImages ? parseVideoUrl(currentVideoUrl) : { provider: 'none' as const }
  const currentImage = hasImages && project?.images ? project.images[activeImageIndex] : null
  const isSplitPlaylist =
    !hasImages && tracks.length > 1 && !(project?.ledWall && ledMode === 'wall')
  const isVerticalSplit = isSplitPlaylist && project?.aspect === '9:16'
  const creditSheet = project ? getProjectCreditSheet(project) : null

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start md:items-center justify-center bg-black/95 backdrop-blur-sm px-3 pt-14 pb-8 md:p-8 overflow-y-auto overflow-x-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="fixed top-3 right-3 md:top-7 md:right-8 z-30 inline-flex items-center gap-2 bg-black/80 border border-[#313131] hover:border-[#E34510] backdrop-blur-sm px-2.5 py-1.5 text-[#F3F4F6] hover:text-[#E34510] transition-colors font-mono-label text-[10px] md:text-[11px] tracking-[0.2em] uppercase cursor-pointer"
            aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
          >
            <span className="hidden sm:inline">{lang === 'vi' ? 'ĐÓNG' : 'CLOSE'}</span>
            <X className="w-5 h-5 md:w-6 md:h-6 stroke-[1.75]" />
          </button>

          {/* Prev / Next arrows between projects */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onPrev()
                }}
                className="hidden md:inline-flex items-center justify-center fixed left-5 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 border border-[#313131] bg-black/70 text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] transition-colors cursor-pointer"
                aria-label={lang === 'vi' ? 'Dự án trước' : 'Previous project'}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onNext()
                }}
                className="hidden md:inline-flex items-center justify-center fixed right-5 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 border border-[#313131] bg-black/70 text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] transition-colors cursor-pointer"
                aria-label={lang === 'vi' ? 'Dự án tiếp theo' : 'Next project'}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Main Lightbox Frame */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${isSplitPlaylist ? 'max-w-[1280px]' : 'max-w-[1060px]'} flex flex-col md:my-auto py-1 md:py-6 overflow-x-hidden`}
          >
            <div
              className={
                isSplitPlaylist
                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-start'
                  : 'flex flex-col'
              }
            >
              <div
                className={
                  isVerticalSplit
                    ? 'lg:col-span-5 flex flex-col min-w-0'
                    : isSplitPlaylist
                    ? 'lg:col-span-8 flex flex-col min-w-0'
                    : 'flex flex-col min-w-0'
                }
              >
            {/* Media Stage: Cinema Film Dossier OR LED Wall OR Video/Playlist/Drive Player */}
            {hasImages && currentImage ? (
              (() => {
                const trailerParsed = currentImage.trailerUrl
                  ? parseVideoUrl(currentImage.trailerUrl)
                  : null
                const trailerThumb =
                  trailerParsed && trailerParsed.provider === 'youtube'
                    ? trailerParsed.thumbnailUrl
                    : ''
                const hasDossier = Boolean(
                  currentImage.title || currentImage.synopsis || currentImage.pressLinks?.length
                )

                return (
                  <div className="flex flex-col gap-4">
                    {/* Top Switcher Bar: Poster | Trailer */}
                    {currentImage.trailerUrl && (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-1 border border-[#313131] p-0.5 bg-[#050505]">
                          <button
                            type="button"
                            onClick={() => setFilmMediaTab('poster')}
                            className={`px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                              filmMediaTab === 'poster'
                                ? 'bg-[#E34510] text-white'
                                : 'text-[#666666] hover:text-[#F3F4F6]'
                            }`}
                          >
                            POSTER
                          </button>
                          <button
                            type="button"
                            onClick={() => setFilmMediaTab('trailer')}
                            className={`px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                              filmMediaTab === 'trailer'
                                ? 'bg-[#E34510] text-white'
                                : 'text-[#666666] hover:text-[#F3F4F6]'
                            }`}
                          >
                            TRAILER / DEMO
                          </button>
                        </div>
                        <a
                          href={currentImage.trailerUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#BDBDBD] hover:text-[#E34510] transition-colors"
                        >
                          <span>YOUTUBE</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}

                    {/* Main 2-Column Film Dossier */}
                    {hasDossier ? (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start bg-[#050505] border border-[#313131] p-4 sm:p-5">
                        {/* Left visual column */}
                        <div
                          className={
                            filmMediaTab === 'trailer' ? 'lg:col-span-7 flex flex-col gap-3' : 'lg:col-span-5 flex flex-col gap-3'
                          }
                        >
                          {filmMediaTab === 'trailer' &&
                          trailerParsed &&
                          trailerParsed.provider === 'youtube' ? (
                            <div className="relative w-full aspect-video bg-black border border-[#313131] overflow-hidden">
                              <iframe
                                src={trailerParsed.embedUrl}
                                title={currentImage.title || currentImage.caption}
                                className="w-full h-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                              />
                            </div>
                          ) : (
                            <div className="relative w-full aspect-[2/3] max-h-[56vh] mx-auto bg-black border border-[#313131] flex items-center justify-center overflow-hidden">
                              <img
                                key={currentImage.src}
                                src={currentImage.src}
                                alt={currentImage.title || currentImage.caption}
                                onError={(e) => handleMediaErrorWithFlatFallback(e)}
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}

                          {/* Quick trailer preview thumbnail when viewing Poster */}
                          {filmMediaTab === 'poster' && trailerThumb && (
                            <button
                              type="button"
                              onClick={() => setFilmMediaTab('trailer')}
                              className="group relative w-full aspect-video bg-black border border-[#313131] hover:border-[#E34510] overflow-hidden cursor-pointer transition-colors"
                            >
                              <img
                                src={trailerThumb}
                                alt=""
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                              />
                              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center gap-2">
                                <span className="inline-flex items-center justify-center w-9 h-9 bg-[#E34510] text-white">
                                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                                </span>
                                <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-white bg-black/65 px-2.5 py-1 border border-white/25">
                                  {lang === 'vi' ? 'XEM TRAILER / DEMO' : 'WATCH TRAILER / DEMO'}
                                </span>
                              </div>
                            </button>
                          )}
                        </div>

                        {/* Right dossier info column */}
                        <div
                          className={
                            filmMediaTab === 'trailer'
                              ? 'lg:col-span-5 flex flex-col gap-4'
                              : 'lg:col-span-7 flex flex-col gap-4'
                          }
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono-label text-[9px] uppercase tracking-[0.16em] mb-2">
                              {currentImage.year && (
                                <span className="px-2 py-0.5 bg-[#E34510] text-white font-bold">
                                  {currentImage.year}
                                </span>
                              )}
                              {currentImage.channel && (
                                <span className="px-2 py-0.5 border border-[#313131] text-[#BDBDBD]">
                                  {currentImage.channel}
                                </span>
                              )}
                              {currentImage.genre && (
                                <span className="text-[#E34510] font-bold">{currentImage.genre}</span>
                              )}
                            </div>
                            <h3 className="text-[24px] sm:text-[28px] font-bold uppercase tracking-[-0.02em] leading-tight text-[#F3F4F6]">
                              {currentImage.title || currentImage.caption}
                            </h3>
                          </div>

                          {/* Metadata table */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-b border-[#313131] py-3.5 text-[12px]">
                            {currentImage.director && (
                              <div>
                                <p className="font-mono-label text-[8.5px] uppercase tracking-[0.18em] text-[#666666] mb-0.5">
                                  {lang === 'vi' ? 'ĐẠO DIỄN' : 'DIRECTOR'}
                                </p>
                                <p className="text-[#F3F4F6] font-medium">{currentImage.director}</p>
                              </div>
                            )}
                            {currentImage.production && (
                              <div>
                                <p className="font-mono-label text-[8.5px] uppercase tracking-[0.18em] text-[#666666] mb-0.5">
                                  {lang === 'vi' ? 'ĐƠN VỊ SẢN XUẤT' : 'PRODUCTION'}
                                </p>
                                <p className="text-[#F3F4F6] font-medium">{currentImage.production}</p>
                              </div>
                            )}
                            {currentImage.role && (
                              <div className="sm:col-span-2">
                                <p className="font-mono-label text-[8.5px] uppercase tracking-[0.18em] text-[#666666] mb-0.5">
                                  {lang === 'vi' ? 'VAI TRÒ / THAM GIA' : 'ROLE / CREDIT'}
                                </p>
                                <p className="text-[#E34510] font-bold">{currentImage.role}</p>
                              </div>
                            )}
                            {currentImage.cast && (
                              <div className="sm:col-span-2">
                                <p className="font-mono-label text-[8.5px] uppercase tracking-[0.18em] text-[#666666] mb-0.5">
                                  {lang === 'vi' ? 'DÀN DIỄN VIÊN' : 'CAST'}
                                </p>
                                <p className="text-[#BDBDBD] leading-relaxed">{currentImage.cast}</p>
                              </div>
                            )}
                            {currentImage.ost && (
                              <div className="sm:col-span-2">
                                <p className="font-mono-label text-[8.5px] uppercase tracking-[0.18em] text-[#666666] mb-0.5">
                                  {lang === 'vi' ? 'NHẠC PHIM / OST' : 'SOUNDTRACK / OST'}
                                </p>
                                <p className="text-[#F3F4F6]">{currentImage.ost}</p>
                              </div>
                            )}
                          </div>

                          {/* Synopsis & Background */}
                          {currentImage.synopsis && (
                            <div>
                              <p className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                                {lang === 'vi' ? 'NỘI DUNG CHÍNH' : 'SYNOPSIS'}
                              </p>
                              <p className="text-[13px] sm:text-[13.5px] leading-[1.7] text-[#BDBDBD]">
                                {currentImage.synopsis}
                              </p>
                            </div>
                          )}

                          {currentImage.background && (
                            <div>
                              <p className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510] mb-1">
                                {lang === 'vi' ? 'BỐI CẢNH & PHÁT SÓNG' : 'BACKGROUND & BROADCAST'}
                              </p>
                              <p className="text-[13px] sm:text-[13.5px] leading-[1.7] text-[#BDBDBD]">
                                {currentImage.background}
                              </p>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            {currentImage.trailerUrl && (
                              <button
                                type="button"
                                onClick={() => setFilmMediaTab('trailer')}
                                className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-4 py-2 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                              >
                                <Play className="w-3.5 h-3.5 fill-white text-white" />
                                <span>{lang === 'vi' ? 'PHÁT TRAILER' : 'PLAY TRAILER'}</span>
                              </button>
                            )}
                            {currentImage.playlistUrl && (
                              <a
                                href={currentImage.playlistUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 border border-[#313131] hover:border-[#E34510] text-[#F3F4F6] hover:text-[#E34510] px-4 py-2 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors"
                              >
                                <span>{lang === 'vi' ? 'TRỌN BỘ / THÊM' : 'FULL SERIES / MORE'}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>

                          {/* Press Coverage Links */}
                          {currentImage.pressLinks && currentImage.pressLinks.length > 0 && (
                            <div className="pt-2 border-t border-[#313131]">
                              <p className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#666666] mb-2">
                                {lang === 'vi' ? 'BÁO CHÍ & TRUYỀN THÔNG' : 'PRESS & MEDIA'}
                              </p>
                              <div className="flex flex-col gap-2">
                                {currentImage.pressLinks.map((press) => (
                                  <a
                                    key={press.url}
                                    href={press.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center gap-3 px-2.5 py-2 border border-[#313131] hover:border-[#E34510] bg-black/40 transition-colors"
                                  >
                                    {press.thumbnail && (
                                      <img
                                        src={press.thumbnail}
                                        alt={press.outlet}
                                        loading="lazy"
                                        onError={(e) =>
                                          handleMediaErrorWithFlatFallback(e, (img) => {
                                            img.style.display = 'none'
                                          })
                                        }
                                        className="w-16 h-11 sm:w-[72px] sm:h-12 shrink-0 object-cover border border-[#313131] grayscale-[30%] group-hover:grayscale-0 transition-all duration-300"
                                      />
                                    )}
                                    <div className="min-w-0 flex-1">
                                      <span className="font-mono-label text-[8.5px] uppercase tracking-[0.16em] text-[#E34510] block">
                                        {press.outlet}
                                      </span>
                                      <span className="text-[12px] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors line-clamp-2 block leading-snug">
                                        {press.title}
                                      </span>
                                    </div>
                                    <ExternalLink className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#E34510] shrink-0" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full h-[60vh] max-h-[640px] bg-[#050505] border border-[#313131] flex items-center justify-center overflow-hidden p-2">
                        <img
                          key={currentImage.src}
                          src={currentImage.src}
                          alt={currentImage.caption}
                          onError={(e) => handleMediaErrorWithFlatFallback(e)}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    )}

                    {/* Bottom 5-Column Poster Filmstrip */}
                    {project.images && project.images.length > 1 && (
                      <div className="grid grid-cols-5 gap-2">
                        {project.images.map((img, idx) => {
                          const active = idx === activeImageIndex
                          return (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setActiveImageIndex(idx)}
                              className={`group relative aspect-[2/3] sm:aspect-auto sm:h-28 bg-[#050505] border overflow-hidden transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#E34510]'
                                  : 'border-[#313131] opacity-60 hover:opacity-100'
                              }`}
                              aria-label={img.title || img.caption}
                            >
                              <img
                                src={img.src}
                                alt={img.title || img.caption}
                                onError={(e) => handleMediaErrorWithFlatFallback(e)}
                                className="w-full h-full object-cover"
                              />
                              <div className="hidden sm:flex absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-1.5 items-end">
                                <span className="font-mono-label text-[8px] font-bold uppercase tracking-[0.06em] text-white truncate">
                                  {img.title || img.caption}
                                </span>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })()
            ) : project.ledWall && tracks.length > 0 ? (
              <div className="flex flex-col gap-3">
                {/* LED Wall / Single View switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 border border-[#313131] p-0.5 bg-[#050505]">
                    <button
                      type="button"
                      onClick={() => setLedMode('wall')}
                      className={`px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        ledMode === 'wall'
                          ? 'bg-[#E34510] text-white'
                          : 'text-[#666666] hover:text-[#F3F4F6]'
                      }`}
                    >
                      LED WALL ({tracks.length} LIVE)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLedMode('single')}
                      className={`px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        ledMode === 'single'
                          ? 'bg-[#E34510] text-white'
                          : 'text-[#666666] hover:text-[#F3F4F6]'
                      }`}
                    >
                      SINGLE VIEW
                    </button>
                  </div>
                  <span className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#666666]">
                    {ledMode === 'wall'
                      ? 'ALL VISUALS PLAYING LIVE · CLICK ANY SCREEN TO EXPAND'
                      : 'NATIVE ASPECT RATIO · FULL SOUND'}
                  </span>
                </div>

                {ledMode === 'wall' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 bg-black border border-[#313131] p-2 max-h-[68vh] overflow-y-auto">
                    {tracks.map((track, idx) => {
                      const tParsed = parseVideoUrl(track.videoUrl)
                      return (
                        <button
                          key={track.videoUrl}
                          type="button"
                          onClick={() => {
                            setActiveTrackIndex(idx)
                            setLedMode('single')
                          }}
                          className="group relative bg-[#050505] border border-[#313131] hover:border-[#E34510] overflow-hidden text-left transition-colors cursor-pointer"
                        >
                          <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
                            {tParsed.provider === 'youtube' ? (
                              <iframe
                                src={`https://www.youtube.com/embed/${tParsed.id}?autoplay=1&mute=1&loop=1&playlist=${tParsed.id}&controls=0&modestbranding=1&rel=0&playsinline=1`}
                                title={track.title}
                                allow="autoplay; encrypted-media; picture-in-picture"
                                className="w-full h-full border-0 pointer-events-none"
                                loading="lazy"
                              />
                            ) : (
                              <video
                                src={track.videoUrl}
                                poster={track.thumbnail}
                                autoPlay
                                loop
                                muted
                                playsInline
                                preload="metadata"
                                className="w-full h-full object-contain bg-black"
                              />
                            )}
                          </div>
                          <div className="px-2 py-1.5 flex items-center justify-between gap-2 bg-black/90 border-t border-[#313131]/60">
                            <span className="font-mono-label text-[9px] text-[#E34510] shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-medium text-[#F3F4F6] truncate flex-1">
                              {track.title}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                ) : parsed.provider === 'youtube' ? (
                  <div className="relative w-full aspect-video bg-black border border-[#313131] overflow-hidden">
                    <iframe
                      key={parsed.embedUrl}
                      src={parsed.embedUrl}
                      title={currentTrack?.title || project.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative w-full bg-black border border-[#313131] flex items-center justify-center overflow-hidden">
                    <video
                      key={currentVideoUrl}
                      src={currentVideoUrl}
                      controls
                      autoPlay
                      playsInline
                      poster={currentTrack?.thumbnail || project.thumbnail}
                      className="w-full h-auto max-h-[68vh] object-contain bg-black"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div
                className={
                  project.aspect === '9:16'
                    ? 'relative w-[min(74vw,300px)] sm:w-[340px] md:w-[360px] mx-auto aspect-[9/16] max-h-[56dvh] sm:max-h-[66vh] bg-[#050505] border border-[#313131] overflow-hidden'
                    : parsed.provider === 'mp4'
                    ? 'relative w-full bg-black border border-[#313131] flex items-center justify-center overflow-hidden'
                    : 'relative w-full aspect-video bg-[#050505] border border-[#313131] overflow-hidden'
                }
              >
                {parsed.provider === 'youtube' ||
                parsed.provider === 'youtube-playlist' ||
                parsed.provider === 'vimeo' ? (
                  <iframe
                    key={parsed.embedUrl}
                    src={parsed.embedUrl}
                    title={currentTrack?.title || project.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : parsed.provider === 'gdrive' ? (
                  <iframe
                    key={parsed.embedUrl}
                    src={parsed.embedUrl}
                    title={currentTrack?.title || project.title}
                    className="w-full h-full border-0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                ) : parsed.provider === 'mp4' ? (
                  <video
                    key={parsed.src}
                    src={parsed.src}
                    controls
                    autoPlay
                    playsInline
                    poster={currentTrack?.thumbnail || project.thumbnail}
                    className="w-full h-auto max-h-[68vh] object-contain bg-black"
                  />
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center">
                    {project.thumbnail && (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        onError={(e) =>
                          handleMediaErrorWithFlatFallback(e, (img) => {
                            img.style.display = 'none'
                          })
                        }
                        className="absolute inset-0 w-full h-full object-cover opacity-35"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
                    <div className="relative z-10 max-w-md text-center px-6">
                      <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#E34510] mb-3">
                        VIDEO LINK CHƯA ĐƯỢC GẮN
                      </p>
                      <p className="text-[18px] font-bold uppercase tracking-[0.04em] text-[#F3F4F6] mb-2">
                        {project.title}
                      </p>
                      <p className="text-[13px] leading-relaxed text-[#BDBDBD]">
                        Dán link <span className="text-[#F3F4F6]">YouTube Không công khai (Unlisted)</span> của dự án này vào file{' '}
                        <code className="font-mono-label text-[#E34510]">src/data/projects.ts</code> để khách bấm vào xem trực tiếp ngay tại đây.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Metadata strip under player */}
            <div className="pt-4 md:pt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[#313131]/80 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#E34510]">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="font-mono-label text-[9px] uppercase tracking-[0.16em] px-1.5 py-0.5 border border-[#E34510]/60 text-[#F3F4F6]">
                      {project.badge}
                    </span>
                  )}
                  {(currentTrack?.client || project.client) && (
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                      / {currentTrack?.client || project.client}
                    </span>
                  )}
                  {project.year && (
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#666666]">
                      / {project.year}
                    </span>
                  )}
                </div>
                <h3 className="text-[16px] sm:text-[20px] md:text-[24px] font-bold uppercase leading-snug tracking-[0.02em] text-[#F3F4F6]">
                  {currentTrack?.title || project.title}
                </h3>
                {project.description && (
                  <p className="mt-1.5 text-[12.5px] sm:text-[14px] leading-relaxed text-[#BDBDBD] max-w-2xl">
                    {project.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {onBookSimilar && (
                  <button
                    type="button"
                    onClick={() => onBookSimilar(project)}
                    className="inline-flex items-center gap-1.5 bg-[#E34510] hover:bg-[#f25924] text-white px-3.5 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {lang === 'vi' ? 'ĐẶT DỰ ÁN TƯƠNG TỰ' : 'BOOK SIMILAR PROJECT'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap ${
                    copiedLink
                      ? 'border-[#E34510] text-[#E34510]'
                      : 'border-[#313131] text-[#BDBDBD] hover:border-[#E34510] hover:text-[#E34510]'
                  }`}
                >
                  {copiedLink ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedLink
                      ? lang === 'vi'
                        ? 'ĐÃ COPY LINK'
                        : 'COPIED'
                      : 'COPY LINK'}
                  </span>
                </button>
                {currentVideoUrl && !hasImages && (
                  <a
                    href={currentVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#BDBDBD] hover:text-[#E34510] transition-colors whitespace-nowrap"
                  >
                    <span>{lang === 'vi' ? 'MỞ VIDEO' : 'OPEN LINK'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {hasMultiple && (
                  <div className="flex md:hidden items-center gap-2">
                    <button
                      type="button"
                      onClick={onPrev}
                      className="w-9 h-9 border border-[#313131] flex items-center justify-center text-[#F3F4F6]"
                      aria-label={lang === 'vi' ? 'Trước' : 'Previous'}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      className="w-9 h-9 border border-[#313131] flex items-center justify-center text-[#F3F4F6]"
                      aria-label={lang === 'vi' ? 'Sau' : 'Next'}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Stink-style Agency Credit Strip */}
            {!hasImages && creditSheet && (
              <div
                data-testid="lightbox-credit-sheet"
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 pb-1"
              >
                <div>
                  <p className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#666666] mb-1">
                    {lang === 'vi' ? 'VAI TRÒ / CREDIT' : 'ROLE / CREDIT'}
                  </p>
                  <p className="text-[12.5px] font-medium text-[#F3F4F6] leading-snug">
                    {creditSheet.role[lang]}
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#666666] mb-1">
                    {lang === 'vi' ? 'HẠNG MỤC BÀN GIAO' : 'DELIVERABLES'}
                  </p>
                  <p className="text-[12.5px] font-medium text-[#F3F4F6] leading-snug">
                    {creditSheet.deliverables[lang]}
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#666666] mb-1">
                    {lang === 'vi' ? 'THIẾT BỊ & PIPELINE' : 'CAMERA & PIPELINE'}
                  </p>
                  <p className="text-[12.5px] font-medium text-[#BDBDBD] leading-snug">
                    {creditSheet.pipeline[lang]}
                  </p>
                </div>
              </div>
            )}

              </div>

              {/* YouTube-Style Vertical Playlist Sidebar (Right Column) */}
              {isSplitPlaylist && (
                <aside
                  className={`${
                    isVerticalSplit
                      ? 'lg:col-span-7 lg:max-h-[68vh]'
                      : 'lg:col-span-4 lg:max-h-[600px]'
                  } bg-[#050505] border border-[#313131] flex flex-col max-h-[42dvh] sm:max-h-[48vh] overflow-hidden`}
                >
                  <div className="px-4 py-3 border-b border-[#313131] bg-black/70 shrink-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.2em] text-[#E34510]">
                        PLAYLIST
                      </span>
                      <span className="font-mono-label text-[10px] tabular-nums text-[#BDBDBD]">
                        {String(activeTrackIndex + 1).padStart(2, '0')} /{' '}
                        {String(tracks.length).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-[#F3F4F6] truncate">
                      {project.title}
                    </p>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-[#313131]/50">
                    {tracks.map((track, idx) => {
                      const active = idx === activeTrackIndex
                      const tParsed = parseVideoUrl(track.videoUrl)
                      const tThumb =
                        track.thumbnail ||
                        (tParsed.provider === 'youtube'
                          ? tParsed.thumbnailUrl
                          : tParsed.provider === 'gdrive'
                          ? `https://drive.google.com/thumbnail?id=${tParsed.id}&sz=w480`
                          : '')
                      return (
                        <button
                          key={track.videoUrl}
                          type="button"
                          onClick={() => setActiveTrackIndex(idx)}
                          className={`group w-full flex items-center gap-2.5 sm:gap-3 p-2 sm:p-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E34510]/15 text-[#F3F4F6]'
                              : 'bg-transparent text-[#BDBDBD] hover:bg-white/[0.04] hover:text-[#F3F4F6]'
                          }`}
                        >
                          {/* Episode number / play indicator */}
                          <span
                            className={`w-5 text-center font-mono-label text-[10px] tabular-nums shrink-0 ${
                              active ? 'text-[#E34510] font-bold' : 'text-[#666666]'
                            }`}
                          >
                            {active ? (
                              <Play className="w-3 h-3 fill-[#E34510] text-[#E34510] mx-auto" />
                            ) : (
                              String(idx + 1).padStart(2, '0')
                            )}
                          </span>

                          {/* Original Video Thumbnail */}
                          <div
                            className={`relative shrink-0 bg-black overflow-hidden border ${
                              active ? 'border-[#E34510]' : 'border-[#313131]'
                            } ${
                              project.aspect === '9:16'
                                ? 'w-11 sm:w-12 aspect-[9/16]'
                                : 'w-24 sm:w-28 aspect-video'
                            }`}
                          >
                            {tThumb ? (
                              <img
                                src={tThumb}
                                alt=""
                                loading="lazy"
                                onError={(e) =>
                                  handleMediaErrorWithFlatFallback(e, (img) => {
                                    img.style.display = 'none'
                                  })
                                }
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-[#111]">
                                <Play className="w-3 h-3 text-[#666666]" />
                              </div>
                            )}
                          </div>

                          {/* Title + Client */}
                          <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                            <span
                              className={`text-[12px] leading-snug line-clamp-2 ${
                                active ? 'font-bold text-[#F3F4F6]' : 'font-medium'
                              }`}
                            >
                              {track.title}
                            </span>
                            <span
                              className={`font-mono-label text-[9px] uppercase tracking-[0.12em] truncate ${
                                active ? 'text-[#E34510]' : 'text-[#666666]'
                              }`}
                            >
                              {active ? 'PLAYING NOW' : track.client || project.client || ''}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </aside>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

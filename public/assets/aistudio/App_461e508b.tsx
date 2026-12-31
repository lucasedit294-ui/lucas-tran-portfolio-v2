import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Camera, Film, Play } from 'lucide-react'
import { CustomCursor } from './components/CustomCursor'
import { Header, type PageId } from './components/Header'
import { LiveHudBar } from './components/LiveHudBar'
import { LocationSocialBlock } from './components/LocationSocialBlock'
import { Preloader } from './components/Preloader'
import { VideoLightbox } from './components/VideoLightbox'
import { ZaloQrModal } from './components/ZaloQrModal'
import { usePreferences } from './context/PreferencesContext'
import { PHOTO_ALBUMS } from './data/photos'
import { HERO_SHOWREEL, SELECTED_WORKS, type ProjectItem } from './data/projects'
import { BRAND_LOGOS_TIER1, BRAND_LOGOS_TIER2, SITE_INFO, VISUAL_GALLERY } from './data/site'
import { AboutPage } from './pages/AboutPage'
import { ArticlesPage } from './pages/ArticlesPage'
import { ContactPage } from './pages/ContactPage'
import { ExpertisePage } from './pages/ExpertisePage'
import { GalleryPage } from './pages/GalleryPage'
import { PhotoPage } from './pages/PhotoPage'
import { ProjectsHubPage } from './pages/ProjectsHubPage'
import { TeamPage } from './pages/TeamPage'
import { parseVideoUrl } from './utils/video'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

const HERO_PROJECT_ITEM: ProjectItem = {
  id: 'hero-showreel',
  title: HERO_SHOWREEL.title,
  category: HERO_SHOWREEL.category,
  year: HERO_SHOWREEL.year,
  videoUrl: HERO_SHOWREEL.lightboxVideoUrl || HERO_SHOWREEL.autoplayMp4,
  thumbnail: HERO_SHOWREEL.posterImage,
  description: HERO_SHOWREEL.description,
}

const FILTER_GROUPS = [
  { id: 'ALL', label: 'ALL', match: () => true },
  {
    id: 'TVC',
    label: 'TVC',
    match: (w: ProjectItem) => /tvc|commercial/i.test(w.category),
  },
  {
    id: 'LIVE_EVENT',
    label: 'LIVE & EVENT',
    match: (w: ProjectItem) => /live performance|event & recap/i.test(w.category),
  },
  {
    id: 'SHORT_CLIP',
    label: 'SHORT CLIP',
    match: (w: ProjectItem) => /short clip/i.test(w.category),
  },
  {
    id: 'SHOW_LIVE',
    label: 'SHOW & LIVE',
    match: (w: ProjectItem) => /show & series|livestream/i.test(w.category),
  },
  {
    id: 'PODCAST',
    label: 'PODCAST',
    match: (w: ProjectItem) => /^podcast$/i.test(w.category),
  },
  {
    id: 'VISUAL_LED',
    label: 'VISUAL LED',
    match: (w: ProjectItem) => /visual led/i.test(w.category),
  },
  {
    id: 'FILM',
    label: 'FILM',
    match: (w: ProjectItem) => /^film$/i.test(w.category),
  },
]

const ALBUM_CATEGORIES = [
  {
    num: '01',
    title: 'LIVE PERFORMANCE',
    match: (w: ProjectItem) => /live performance/i.test(w.category),
  },
  {
    num: '02',
    title: 'TVC & COMMERCIAL',
    match: (w: ProjectItem) => /tvc|commercial/i.test(w.category),
  },
  {
    num: '03',
    title: 'EVENT & RECAP',
    match: (w: ProjectItem) => /event & recap/i.test(w.category),
  },
  {
    num: '04',
    title: 'SHORT CLIP (9:16)',
    match: (w: ProjectItem) => /short clip/i.test(w.category),
  },
  {
    num: '05',
    title: 'SHOW & LIVESTREAM',
    match: (w: ProjectItem) => /show & series|livestream/i.test(w.category),
  },
  {
    num: '06',
    title: 'PODCAST',
    match: (w: ProjectItem) => /^podcast$/i.test(w.category),
  },
  {
    num: '07',
    title: 'VISUAL LED',
    match: (w: ProjectItem) => /visual led/i.test(w.category),
  },
  {
    num: '08',
    title: 'FILM PRODUCTION',
    match: (w: ProjectItem) => /^film$/i.test(w.category),
  },
]

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase()
  if (hash === 'lucasteam' || hash === 'team') {
    return 'team'
  }
  if (
    hash === 'about' ||
    hash === 'expertise' ||
    hash === 'projects' ||
    hash === 'works' ||
    hash === 'albums' ||
    hash === 'photo' ||
    hash === 'gallery' ||
    hash === 'articles' ||
    hash === 'contact'
  ) {
    return hash
  }
  return 'home'
}

export function App() {
  const { lang, theme } = usePreferences()
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash())
  const [selectedWorkIndex, setSelectedWorkIndex] = useState<number | null>(null)
  const [initialTrackIndex, setInitialTrackIndex] = useState(0)
  const [initialImageIndex, setInitialImageIndex] = useState(0)
  const [initialLedMode, setInitialLedMode] = useState<'wall' | 'single' | undefined>(undefined)
  const [heroLightboxOpen, setHeroLightboxOpen] = useState(false)
  const [zaloOpen, setZaloOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [viewMode, setViewMode] = useState<'albums' | 'clean' | 'index'>('albums')
  const [loaderReplayKey, setLoaderReplayKey] = useState(0)

  const filteredWorks = useMemo(() => {
    const group = FILTER_GROUPS.find((g) => g.id === activeFilter) ?? FILTER_GROUPS[0]
    return SELECTED_WORKS.filter(group.match)
  }, [activeFilter])

  const navigate = useCallback((page: PageId, opts?: { sectionId?: string }) => {
    setActivePage(page)
    setSelectedWorkIndex(null)
    setHeroLightboxOpen(false)
    if (page === 'home' || page === 'works' || page === 'albums') {
      setViewMode('albums')
      setActiveFilter('ALL')
    }

    const nextHash = page === 'home' ? '#/' : `#/${page}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }

    if (opts?.sectionId) {
      window.setTimeout(() => {
        document.getElementById(opts.sectionId!)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const page = getPageFromHash()
      setActivePage(page)
      if (page === 'home' || page === 'works' || page === 'albums') {
        setViewMode('albums')
        setActiveFilter('ALL')
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeLightboxProject = heroLightboxOpen
    ? HERO_PROJECT_ITEM
    : selectedWorkIndex !== null
    ? filteredWorks[selectedWorkIndex] ?? null
    : null

  const closeLightbox = () => {
    setHeroLightboxOpen(false)
    setSelectedWorkIndex(null)
    setInitialTrackIndex(0)
    setInitialImageIndex(0)
    setInitialLedMode(undefined)
  }

  const handlePrevWork = () => {
    if (selectedWorkIndex === null || filteredWorks.length === 0) return
    setSelectedWorkIndex((selectedWorkIndex - 1 + filteredWorks.length) % filteredWorks.length)
  }

  const handleNextWork = () => {
    if (selectedWorkIndex === null || filteredWorks.length === 0) return
    setSelectedWorkIndex((selectedWorkIndex + 1) % filteredWorks.length)
  }

  const getThumbnail = (work: ProjectItem) => {
    if (work.thumbnail) return work.thumbnail
    const parsed = parseVideoUrl(work.videoUrl)
    if (parsed.provider === 'youtube') return parsed.thumbnailUrl
    if (parsed.provider === 'gdrive') return parsed.thumbnailUrl
    return ''
  }

  const renderWorksBlock = (isDedicatedPage: boolean) => {
    const headingTag = isDedicatedPage ? (
      <h1 className="text-[44px] sm:text-[60px] md:text-[76px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
        <span className="text-[#E34510] block sm:inline">
          {viewMode === 'albums' ? 'PROJECT' : 'SELECTED'}
        </span>{' '}
        <span className="text-[#F3F4F6] block sm:inline">
          {viewMode === 'albums' ? 'ALBUMS' : 'WORKS'}
        </span>
      </h1>
    ) : (
      <h2 className="text-[44px] sm:text-[56px] md:text-[68px] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
        <span className="text-[#E34510] block sm:inline">SELECTED</span>{' '}
        <span className="text-[#F3F4F6] block sm:inline">WORKS</span>
      </h2>
    )

    return (
      <section
        id="works"
        className={
          isDedicatedPage
            ? 'pt-[110px] md:pt-[148px] pb-24 px-4 md:px-10 max-w-[1440px] mx-auto'
            : 'px-4 md:px-10 pb-20 md:pb-28 max-w-[1440px] mx-auto'
        }
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-10 px-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_CINEMA }}
          >
            {isDedicatedPage && (
              <div className="mb-5 inline-flex items-center border border-[#313131] p-1 gap-1 bg-[#050505]">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] bg-[#E34510] text-white cursor-default"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'VIDEO / PHIM' : 'VIDEO / FILM'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('photo')}
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666] hover:text-[#F3F4F6] transition-colors cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'CHỤP ẢNH' : 'PHOTOGRAPHY'}</span>
                </button>
              </div>
            )}
            {isDedicatedPage && (
              <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#666666] mb-3">
                [ {viewMode === 'albums' ? 'CATEGORY ARCHIVE' : 'ALL PROJECTS'} ·{' '}
                {SELECTED_WORKS.length} ITEMS ]
              </p>
            )}
            {headingTag}
          </motion.div>

          {/* View mode toggle: ALBUMS | CLEAN | INDEX N° */}
          <div className="flex items-center gap-1 border border-[#313131] p-0.5 w-fit">
            <button
              type="button"
              onClick={() => {
                setViewMode('albums')
                setActiveFilter('ALL')
              }}
              className={`px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                viewMode === 'albums'
                  ? 'bg-[#E34510] text-white'
                  : 'text-[#666666] hover:text-[#F3F4F6]'
              }`}
            >
              ALBUMS
            </button>
            <button
              type="button"
              onClick={() => setViewMode('clean')}
              className={`px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                viewMode === 'clean'
                  ? 'bg-[#E34510] text-white'
                  : 'text-[#666666] hover:text-[#F3F4F6]'
              }`}
            >
              CLEAN
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              className={`px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                viewMode === 'index'
                  ? 'bg-[#E34510] text-white'
                  : 'text-[#666666] hover:text-[#F3F4F6]'
              }`}
            >
              INDEX N°
            </button>
          </div>
        </div>

        {/* Filter bar (hidden in Albums mode) */}
        {viewMode !== 'albums' && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 px-1 border-b border-[#313131] pb-4">
            {FILTER_GROUPS.map((group) => {
              const count = SELECTED_WORKS.filter(group.match).length
              const active = activeFilter === group.id
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(group.id)
                    setSelectedWorkIndex(null)
                  }}
                  className={`relative font-mono-label text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active ? 'text-[#F3F4F6] font-bold' : 'text-[#666666] hover:text-[#BDBDBD]'
                  }`}
                >
                  <span>{group.label}</span>
                  <sup
                    className={`ml-1 text-[9px] tabular-nums ${
                      active ? 'text-[#E34510]' : 'text-[#444444]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </sup>
                  {active && (
                    <motion.span
                      layoutId={isDedicatedPage ? 'pageFilterUnderline' : 'homeFilterUnderline'}
                      className="block absolute -bottom-[17px] left-0 right-0 h-[1px] bg-[#E34510]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* ALBUMS VIEW vs CLEAN / INDEX GRID */}
        {viewMode === 'albums' ? (
          <div className="space-y-12 md:space-y-16">
            {ALBUM_CATEGORIES.map((cat) => {
              const items = SELECTED_WORKS.filter(cat.match)
              if (items.length === 0) return null
              const totalUnits = items.reduce(
                (sum, item) => sum + (item.tracks?.length || item.images?.length || 1),
                0
              )
              return (
                <div key={cat.num} className="border-t border-[#313131] pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6 px-1">
                    <h3 className="text-[22px] sm:text-[28px] md:text-[32px] font-bold uppercase tracking-[-0.02em] text-[#F3F4F6]">
                      <span className="font-mono-label text-[13px] md:text-[15px] text-[#E34510] mr-3">
                        {cat.num}
                      </span>
                      {cat.title}
                    </h3>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                      {String(items.length).padStart(2, '0')} ALBUM{items.length > 1 ? 'S' : ''} ·{' '}
                      {String(totalUnits).padStart(2, '0')} ITEMS
                    </span>
                  </div>

                  {cat.num === '04' && items[0]?.tracks && items[0].tracks.length > 0 ? (
                    (() => {
                      const shortWork = items[0]
                      const globalIdx = SELECTED_WORKS.findIndex((w) => w.id === shortWork.id)
                      const allTracks = shortWork.tracks ?? []
                      const featuredIndices = [0, 2, 4, 7, 9].filter((i) => i < allTracks.length)
                      return (
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 md:gap-4">
                            {featuredIndices.map((trackIdx) => {
                              const track = allTracks[trackIdx]
                              const tParsed = parseVideoUrl(track.videoUrl)
                              const tThumb =
                                track.thumbnail ||
                                (tParsed.provider === 'youtube'
                                  ? tParsed.thumbnailUrl
                                  : tParsed.provider === 'gdrive'
                                  ? `https://drive.google.com/thumbnail?id=${tParsed.id}&sz=w720`
                                  : '')
                              return (
                                <button
                                  key={track.videoUrl}
                                  type="button"
                                  data-cursor="WATCH"
                                  onClick={() => {
                                    setActiveFilter('ALL')
                                    setInitialTrackIndex(trackIdx)
                                    setSelectedWorkIndex(globalIdx)
                                  }}
                                  className="group relative aspect-[9/16] bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                                >
                                  {tThumb && (
                                    <img
                                      src={tThumb}
                                      alt=""
                                      loading="lazy"
                                      onError={(e) => {
                                        e.currentTarget.style.display = 'none'
                                      }}
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                  )}
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                                  <span className="absolute top-2.5 left-2.5 font-mono-label text-[9px] font-bold uppercase tracking-[0.16em] px-1.5 py-0.5 bg-black/75 border border-[#E34510]/70 text-white">
                                    9:16
                                  </span>
                                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 bg-black/60 border border-white/75 group-hover:border-[#E34510] group-hover:bg-[#E34510] transition-colors">
                                    <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                                  </span>
                                  <div className="absolute bottom-0 left-0 right-0 p-3">
                                    {track.client && (
                                      <p className="font-mono-label text-[8px] uppercase tracking-[0.16em] text-[#E34510] mb-1 truncate">
                                        {track.client}
                                      </p>
                                    )}
                                    <p
                                      className="text-[12px] font-bold leading-snug line-clamp-2"
                                      style={{ color: '#FFFFFF' }}
                                    >
                                      {track.title}
                                    </p>
                                  </div>
                                </button>
                              )
                            })}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                              {lang === 'vi'
                                ? `Hiển thị ${featuredIndices.length} / ${allTracks.length} short clip dọc tiêu biểu`
                                : `Showing ${featuredIndices.length} of ${allTracks.length} vertical reels`}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveFilter('ALL')
                                setInitialTrackIndex(0)
                                setSelectedWorkIndex(globalIdx)
                              }}
                              className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-6 py-2.5 font-mono-label text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                            >
                              <span>
                                {lang === 'vi'
                                  ? `XEM THÊM (${allTracks.length} SHORT CLIPS)`
                                  : `VIEW ALL ${allTracks.length} REELS`}
                              </span>
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )
                    })()
                  ) : cat.num === '08' && items[0]?.images && items[0].images.length > 0 ? (
                    (() => {
                      const filmWork = items[0]
                      const globalIdx = SELECTED_WORKS.findIndex((w) => w.id === filmWork.id)
                      const posters = filmWork.images ?? []
                      return (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                          {posters.map((poster, imgIdx) => (
                            <button
                              key={poster.src}
                              type="button"
                              data-cursor="VIEW"
                              onClick={() => {
                                setActiveFilter('ALL')
                                setInitialImageIndex(imgIdx)
                                setSelectedWorkIndex(globalIdx)
                              }}
                              className="group relative aspect-[2/3] bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors overflow-hidden text-left cursor-pointer"
                            >
                              <img
                                src={poster.src}
                                alt={poster.title || poster.caption}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent flex flex-col justify-end p-3 sm:p-3.5">
                                {poster.year && (
                                  <span className="font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#E34510] mb-0.5">
                                    {poster.year} · {poster.channel || 'FILM'}
                                  </span>
                                )}
                                <span
                                  className="text-[12px] sm:text-[13px] font-bold uppercase leading-tight line-clamp-2"
                                  style={{ color: '#FFFFFF' }}
                                >
                                  {poster.title || poster.caption}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      )
                    })()
                  ) : (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                    {items.map((work) => {
                      const globalIdx = SELECTED_WORKS.findIndex((w) => w.id === work.id)
                      const thumb = getThumbnail(work)
                      const countLabel = work.tracks
                        ? `${work.tracks.length} VIDEOS`
                        : work.images
                        ? `${work.images.length} POSTERS`
                        : work.badge || 'PLAY'
                      return (
                        <button
                          key={work.id}
                          type="button"
                          data-cursor="WATCH"
                          onClick={() => {
                            setActiveFilter('ALL')
                            setInitialTrackIndex(0)
                            setInitialLedMode(work.ledWall ? 'wall' : undefined)
                            setSelectedWorkIndex(globalIdx)
                          }}
                          className="group flex flex-col text-left bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                        >
                          <div className="relative w-full aspect-video bg-black overflow-hidden">
                            {thumb && (
                              <img
                                src={thumb}
                                alt=""
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none'
                                }}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                            <span className="absolute top-2 right-2 sm:top-3 sm:right-3 font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.16em] px-1.5 py-0.5 sm:px-2 sm:py-1 bg-black/80 border border-[#E34510]/80 text-[#F3F4F6]">
                              {countLabel}
                            </span>
                            <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 bg-black/70 border border-[#F3F4F6]/70 group-hover:border-[#E34510] transition-colors">
                              <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#E34510] text-[#E34510] ml-0.5" />
                            </span>
                          </div>
                          <div className="p-2.5 sm:p-4 flex flex-col gap-0.5 sm:gap-1">
                            <span className="text-[11px] sm:text-[14px] md:text-[15px] font-bold uppercase tracking-[0.03em] sm:tracking-[0.04em] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors line-clamp-1">
                              {work.title}
                            </span>
                            <span className="font-mono-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#666666] truncate">
                              {work.client || work.category}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div
            className={`grid grid-cols-2 lg:grid-cols-3 ${
              viewMode === 'index' ? 'gap-x-2.5 gap-y-5 sm:gap-x-[8px] sm:gap-y-7' : 'gap-[4px]'
            }`}
          >
            {filteredWorks.map((work, idx) => {
              const thumb = getThumbnail(work)
              const hasMedia = Boolean(
                work.videoUrl.trim() || (work.images && work.images.length > 0)
              )
              const indexLabel = `N°${String(idx + 1).padStart(2, '0')}`
              return (
                <motion.div
                  key={work.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((idx % 3) * 0.05, 0.15),
                    ease: EASE_CINEMA,
                  }}
                  className="flex flex-col"
                >
                  <button
                    type="button"
                    data-cursor="WATCH"
                    onClick={() => setSelectedWorkIndex(idx)}
                    className="work-card group relative block w-full aspect-video bg-[#050505] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                    aria-label={`Xem dự án ${work.title}`}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                        className="work-card-img w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0a0a0a]" />
                    )}

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/62 transition-colors duration-350 flex flex-col items-center justify-center p-4 text-center">
                      <div className="work-card-title flex flex-col items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-9 h-9 border border-[#F3F4F6]/70 bg-black/50">
                          <Play className="w-3.5 h-3.5 fill-[#E34510] text-[#E34510] ml-0.5" />
                        </span>
                        <span className="text-[10px] sm:text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#F3F4F6] leading-tight line-clamp-2">
                          {work.title}
                        </span>
                        <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#E34510]">
                          {work.category}
                          {work.badge ? ` · ${work.badge}` : hasMedia ? '' : ' · READY'}
                        </span>
                      </div>
                    </div>
                  </button>

                  {viewMode === 'index' && (
                    <div className="pt-2.5 pb-1 border-b border-[#313131]/70 flex items-baseline justify-between gap-3 font-mono-label text-[10px] tracking-[0.08em]">
                      <div className="min-w-0">
                        <span className="text-[#E34510] mr-2">{indexLabel}</span>
                        <span className="text-[#F3F4F6] font-bold uppercase truncate">
                          P: {work.title}
                        </span>
                      </div>
                      <div className="shrink-0 text-[#666666] uppercase">
                        {work.badge ? work.badge : work.year ? `Y: ${work.year}` : ''}
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}

        {!isDedicatedPage && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('albums')}
              className="px-6 py-2.5 border border-[#313131] hover:border-[#E34510] text-[11px] font-mono-label font-bold uppercase tracking-[0.18em] text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
            >
              {lang === 'vi' ? 'XEM DẠNG ALBUMS →' : 'VIEW AS ALBUMS →'}
            </button>
            <button
              type="button"
              onClick={() => navigate('works')}
              className="px-6 py-2.5 bg-[#E34510] hover:bg-[#f25924] text-[11px] font-mono-label font-bold uppercase tracking-[0.18em] text-white transition-colors cursor-pointer"
            >
              {lang === 'vi' ? 'MỞ TRANG WORKS ĐẦY ĐỦ' : 'OPEN FULL WORKS PAGE'}
            </button>
          </div>
        )}
      </section>
    )
  }

  return (
    <div className="relative min-h-screen bg-black text-[#F3F4F6]">
      <Preloader replayKey={loaderReplayKey} />
      <CustomCursor />

      <div className="wave-bg" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <Header activePage={activePage} onNavigate={navigate} />

      <main className="relative z-10 pb-8 md:pb-12">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* 1. HERO SHOWREEL */}
              <section
                id="home"
                className="pt-[84px] md:pt-[118px] px-4 md:px-10 max-w-[1440px] mx-auto"
              >
                <motion.button
                  type="button"
                  data-cursor="WATCH"
                  onClick={() => setHeroLightboxOpen(true)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 1.5, ease: EASE_CINEMA }}
                  className="group relative block w-full aspect-[16/9] bg-[#050505] overflow-hidden cursor-pointer border border-[#313131]/60 md:rounded-[2px] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                  aria-label="Phát Showreel của Lucas Tran"
                >
                  {HERO_SHOWREEL.autoplayMp4 ? (
                    <video
                      src={HERO_SHOWREEL.autoplayMp4}
                      poster={HERO_SHOWREEL.posterImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <motion.img
                      src={HERO_SHOWREEL.posterImage}
                      alt="Lucas Tran Showreel"
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-full h-full object-cover grayscale contrast-[1.08] brightness-[0.82] transition-all duration-700 group-hover:grayscale-[30%] group-hover:brightness-90"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/35">
                    <div className="inline-flex items-center gap-3 px-6 py-3 border border-[#F3F4F6]/80 bg-black/60 backdrop-blur-sm">
                      <Play className="w-4 h-4 fill-[#E34510] text-[#E34510]" />
                      <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#F3F4F6]">
                        PLAY SHOWREEL
                      </span>
                    </div>
                  </div>
                </motion.button>
              </section>

              {/* 2. INTRO STATEMENT */}
              <section id="about" className="px-4 sm:px-5 md:px-10 py-10 md:py-28 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 lg:gap-14 items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: EASE_CINEMA }}
                    className="md:col-span-5 flex flex-col items-start gap-3"
                  >
                    <div className="w-full max-w-[300px] sm:max-w-[420px] md:max-w-[480px] aspect-square bg-[#050505] border border-[#313131] overflow-hidden">
                      <img
                        src="/lucas-bjj.jpg"
                        alt="Lucas Tran"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#666666]">
                        [ {SITE_INFO.role} ]
                      </span>
                      <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#444444]">
                        SONY FX3 · SAIGON, VN
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: EASE_CINEMA }}
                    className="md:col-span-7 max-w-[640px]"
                  >
                    <blockquote className="relative border-l-2 border-[#E34510] pl-4 sm:pl-6 py-1">
                      <p className="text-[18px] sm:text-[20px] md:text-[23px] font-medium italic leading-[1.52] text-[#F3F4F6]">
                        <span className="text-[#E34510] font-bold not-italic mr-1 text-[1.15em] leading-none">“</span>
                        {lang === 'vi'
                          ? SITE_INFO.introQuoteVi
                          : 'I have always been drawn to the idea of layered realities. Audiences can instantly tell when footage carries real human breath versus a lifeless stack of pixels.'}
                        <span className="text-[#E34510] font-bold not-italic ml-1 text-[1.15em] leading-none">”</span>
                      </p>
                      <footer className="mt-2.5 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                        — LUCAS TRAN · DIRECTOR&apos;S NOTE
                      </footer>
                    </blockquote>
                    <p className="mt-5 text-[15px] md:text-[16px] leading-[1.65] text-[#BDBDBD]">
                      {lang === 'vi'
                        ? SITE_INFO.introBioVi
                        : 'Over 4 years hands-on in Saigon producing TVCs, Viral Videos, Short-form Content, Live Performances and Photography — guiding brands from concept to final frame.'}
                    </p>

                    {/* Studio-grade Discipline Selector Cards */}
                    <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-2.5 sm:gap-3.5">
                      <button
                        type="button"
                        onClick={() => navigate('works')}
                        className="group relative p-3.5 sm:p-5 bg-[#E34510] hover:bg-[#f25924] text-left transition-all duration-300 cursor-pointer overflow-hidden"
                      >
                        <div className="flex items-start justify-between mb-3.5 sm:mb-6">
                          <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 bg-black/20 text-white">
                            <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </span>
                          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/80 mb-1">
                          01 / {SELECTED_WORKS.length} {lang === 'vi' ? 'DỰ ÁN' : 'PROJECTS'}
                        </p>
                        <p className="text-[13px] sm:text-[18px] font-bold uppercase tracking-[0.02em] text-white leading-tight sm:leading-none">
                          {lang === 'vi' ? 'SẢN XUẤT VIDEO' : 'VIDEO PRODUCTION'}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('photo')}
                        className="group relative p-3.5 sm:p-5 bg-[#050505] border border-[#313131] hover:border-[#E34510] text-left transition-all duration-300 cursor-pointer overflow-hidden"
                      >
                        <div className="flex items-start justify-between mb-3.5 sm:mb-6">
                          <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 border border-[#313131] group-hover:border-[#E34510] text-[#E34510] transition-colors">
                            <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </span>
                          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#F3F4F6] group-hover:text-[#E34510] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#666666] mb-1">
                          02 / {PHOTO_ALBUMS.length} ALBUMS
                        </p>
                        <p className="text-[13px] sm:text-[18px] font-bold uppercase tracking-[0.02em] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors leading-tight sm:leading-none">
                          {lang === 'vi' ? 'CHỤP ẢNH / STUDIO' : 'PHOTO / STUDIO'}
                        </p>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('about')}
                      className="mt-5 inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#E34510] hover:text-[#F3F4F6] transition-colors cursor-pointer"
                    >
                      <span>
                        {lang === 'vi' ? 'GIỚI THIỆU & THIẾT BỊ' : 'ABOUT & GEAR'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                </div>
              </section>

              {/* 3. SELECTED WORKS PREVIEW */}
              {renderWorksBlock(false)}

              {/* 4. COLLAB WITH BRANDS — 2-Row Opposite Slow Marquee (Tiered by Scale) */}
              <section id="brands" className="px-4 md:px-10 py-14 md:py-24 max-w-[1440px] mx-auto">
                <motion.div
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, ease: EASE_CINEMA }}
                  className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1"
                >
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#666666] mb-2">
                      [ 18+ BRANDS &amp; CLIENTS · TIERED ARCHIVE ]
                    </p>
                    <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-bold uppercase leading-[1.02] tracking-[-0.02em]">
                      <span className="text-[#F3F4F6]">COLLAB WITH</span>{' '}
                      <span className="text-[#E34510]">BRANDS</span>
                    </h2>
                  </div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                    {lang === 'vi'
                      ? 'RÊ CHUỘT ĐỂ TẠM DỪNG · XẾP THEO QUY MÔ'
                      : 'HOVER TO PAUSE · SORTED BY SCALE'}
                  </p>
                </motion.div>

                <div className="border-t border-b border-[#313131] divide-y divide-[#313131]/70">
                  {/* Row 1: Tier 1 Global & National Giants (Slow Scroll Left) */}
                  <div className="brand-marquee-mask overflow-hidden py-8 md:py-10 select-none">
                    <div className="brand-marquee-left items-center">
                      {Array.from({ length: 2 }).map((_, loopIdx) => (
                        <div key={`t1-${loopIdx}`} className="flex items-center shrink-0">
                          {BRAND_LOGOS_TIER1.map((brand) => (
                            <div
                              key={`t1-${loopIdx}-${brand.name}`}
                              title={brand.name}
                              className="flex items-center justify-center px-8 md:px-12 h-[48px] shrink-0"
                            >
                              <img
                                src={brand.logoUrl}
                                alt={brand.name}
                                loading="lazy"
                                className={`w-auto object-contain brightness-0 invert opacity-85 hover:opacity-100 transition-opacity duration-300 ${
                                  brand.scaleClass ?? 'max-h-[36px]'
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Row 2: Tier 2 Entertainment, Consumer & Specialist Brands (Slow Scroll Right) */}
                  <div className="brand-marquee-mask overflow-hidden py-8 md:py-10 select-none">
                    <div className="brand-marquee-right items-center">
                      {Array.from({ length: 2 }).map((_, loopIdx) => (
                        <div key={`t2-${loopIdx}`} className="flex items-center shrink-0">
                          {BRAND_LOGOS_TIER2.map((brand) => (
                            <div
                              key={`t2-${loopIdx}-${brand.name}`}
                              title={brand.name}
                              className="flex items-center justify-center px-8 md:px-12 h-[44px] shrink-0"
                            >
                              <img
                                src={brand.logoUrl}
                                alt={brand.name}
                                loading="lazy"
                                className={`w-auto object-contain brightness-0 invert opacity-70 hover:opacity-100 transition-opacity duration-300 ${
                                  brand.scaleClass ?? 'max-h-[34px]'
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 5. VISUAL GALLERY PREVIEW (9 frames + jump to full 53-photo page) */}
              <section id="gallery" className="px-4 md:px-10 py-16 md:py-24 max-w-[1440px] mx-auto">
                <motion.div
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: EASE_CINEMA }}
                  className="mb-4 px-1"
                >
                  <h2 className="text-[36px] sm:text-[42px] md:text-[48px] font-bold uppercase leading-[1.02] tracking-[-0.02em]">
                    <span className="text-[#F3F4F6]">VISUAL</span>{' '}
                    <span className="text-[#E34510]">GALLERY</span>
                  </h2>
                </motion.div>

                <p className="px-1 mb-8 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#666666]">
                  @LUCAS.TRAN · BEHIND THE SCENES &amp; GEAR COLLECTION ({VISUAL_GALLERY.length}{' '}
                  FRAMES) · {SITE_INFO.location}
                </p>

                <div className="grid grid-cols-3 gap-[4px]">
                  {VISUAL_GALLERY.slice(0, 9).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      data-cursor="VIEW"
                      onClick={() => navigate('gallery')}
                      className="group relative aspect-square bg-[#050505] overflow-hidden cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.caption}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-end p-3">
                        <span className="font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#F3F4F6] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {item.caption}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('gallery')}
                    className="px-6 py-2.5 border border-[#313131] hover:border-[#E34510] text-[12px] font-bold uppercase tracking-[0.18em] text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
                  >
                    {lang === 'vi'
                      ? `XEM TẤT CẢ ${VISUAL_GALLERY.length} ẢNH →`
                      : `EXPLORE ALL ${VISUAL_GALLERY.length} PHOTOS →`}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('about', { sectionId: 'about-gear' })}
                    className="px-6 py-2.5 bg-[#E34510] hover:bg-[#f25924] text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors cursor-pointer"
                  >
                    {lang === 'vi' ? 'THIẾT BỊ & DỊCH VỤ' : 'VIEW GEAR & SERVICES'}
                  </button>
                </div>
              </section>

              {/* Marquee */}
              <div className="border-t border-b border-[#313131] py-4 overflow-hidden select-none">
                <div className="marquee-track font-bold uppercase text-[22px] md:text-[32px] tracking-[0.04em] text-[#F3F4F6]/85">
                  {Array.from({ length: 2 }).map((_, loopIdx) => (
                    <div key={loopIdx} className="flex items-center shrink-0">
                      {['VISUALIZE.', 'RECORD.', 'EDIT.', 'GRADE.', 'DELIVER.', 'INSPIRE.'].map(
                        (word) => (
                          <span key={`${loopIdx}-${word}`} className="inline-flex items-center">
                            <span className="px-6 md:px-10">{word}</span>
                            <span className="text-[#E34510]">✳</span>
                          </span>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. DROP US A LINE TEASER */}
              <footer
                id="contact"
                className="px-5 md:px-10 pt-20 md:pt-28 pb-16 max-w-[1440px] mx-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
                  <div className="lg:col-span-5">
                    <h2 className="text-[52px] sm:text-[62px] md:text-[72px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
                      <span className="block text-[#F3F4F6]">DROP</span>
                      <span className="block text-[#E34510]">US</span>
                      <span className="block text-[#F3F4F6]">A LINE</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="mt-8 inline-flex items-center gap-2.5 border border-[#E34510] bg-[#E34510]/10 hover:bg-[#E34510] text-[#F3F4F6] px-5 py-3 font-mono-label text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      <span>{lang === 'vi' ? 'MỞ TRANG GỬI BRIEF' : 'OPEN BRIEF PAGE'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="lg:col-span-7 flex flex-col gap-10">
                    <div>
                      <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#666666] mb-5">
                        LUCAS TRAN PRODUCTIONS
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 border-b border-[#313131] pb-8">
                        <span className="text-[48px] md:text-[60px] font-bold uppercase leading-none tracking-[-0.03em] text-[#F3F4F6]">
                          LUCAS
                        </span>
                        <div className="flex flex-col gap-1.5">
                          <a
                            href={`mailto:${SITE_INFO.email}`}
                            className="text-[16px] md:text-[18px] font-bold text-[#F3F4F6] hover:text-[#E34510] transition-colors break-all"
                          >
                            {SITE_INFO.email}
                          </a>
                          <a
                            href={`tel:${SITE_INFO.phoneHref}`}
                            className="text-[16px] md:text-[18px] font-bold text-[#BDBDBD] hover:text-[#E34510] transition-colors"
                          >
                            {SITE_INFO.phone}
                          </a>
                        </div>
                      </div>
                    </div>

                    <LocationSocialBlock onOpenZalo={() => setZaloOpen(true)} />
                  </div>
                </div>

                {/* Giant Lucas Logo Signature (matching the old Framer site's bold ending) */}
                <div className="mt-16 pt-12 border-t border-[#313131] flex justify-center">
                  <img
                    src="/logolucas.png"
                    alt="Lucas Tran"
                    className={`w-full max-w-[540px] md:max-w-[820px] h-auto object-contain select-none opacity-95 ${
                      theme === 'light' ? 'brightness-0' : ''
                    }`}
                  />
                </div>

                <div className="mt-10 pt-6 pr-12 sm:pr-16 border-t border-[#313131] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                  <span>© {new Date().getFullYear()} LUCAS TRAN. ALL RIGHTS RESERVED.</span>
                  <span>VIDEOGRAPHER &amp; FILM PRODUCER · SAIGON</span>
                </div>
              </footer>
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AboutPage
                onGoContact={() => navigate('contact')}
                onGoWorks={() => navigate('works')}
              />
            </motion.div>
          )}

          {activePage === 'expertise' && (
            <motion.div
              key="page-expertise"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ExpertisePage
                onBook={() => navigate('contact')}
                onOpenZalo={() => setZaloOpen(true)}
                onGoWorks={() => navigate('works')}
                onGoPhoto={() => navigate('photo')}
              />
            </motion.div>
          )}

          {activePage === 'projects' && (
            <motion.div
              key="page-projects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectsHubPage
                onGoVideo={() => navigate('works')}
                onGoPhoto={() => navigate('photo')}
              />
            </motion.div>
          )}

          {(activePage === 'works' || activePage === 'albums') && (
            <motion.div
              key={`page-${activePage}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {renderWorksBlock(true)}
            </motion.div>
          )}

          {activePage === 'photo' && (
            <motion.div
              key="page-photo"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <PhotoPage onGoVideo={() => navigate('works')} />
            </motion.div>
          )}

          {activePage === 'gallery' && (
            <motion.div
              key="page-gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <GalleryPage />
            </motion.div>
          )}

          {activePage === 'articles' && (
            <motion.div
              key="page-articles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ArticlesPage />
            </motion.div>
          )}

          {activePage === 'team' && (
            <motion.div
              key="page-team"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <TeamPage />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ContactPage onOpenZalo={() => setZaloOpen(true)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <LiveHudBar onReplayLoader={() => setLoaderReplayKey((k) => k + 1)} />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Cuộn lên đầu trang"
        className={`fixed right-5 bottom-5 md:right-7 md:bottom-7 z-40 w-10 h-10 rounded-full border border-[#F3F4F6]/60 bg-black/75 backdrop-blur-sm flex items-center justify-center text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] transition-all duration-300 cursor-pointer ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4 stroke-[1.75]" />
      </button>

      <VideoLightbox
        project={activeLightboxProject}
        initialTrackIndex={initialTrackIndex}
        initialImageIndex={initialImageIndex}
        initialLedMode={initialLedMode}
        onClose={closeLightbox}
        onPrev={handlePrevWork}
        onNext={handleNextWork}
        hasMultiple={!heroLightboxOpen && filteredWorks.length > 1}
      />

      <ZaloQrModal open={zaloOpen} onClose={() => setZaloOpen(false)} />
    </div>
  )
}

export default App

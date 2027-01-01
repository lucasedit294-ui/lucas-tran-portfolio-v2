import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Camera, Film, Play } from 'lucide-react'
import { BrandMarqueeLogo } from './components/BrandMarqueeLogo'
import { CustomCursor } from './components/CustomCursor'
import { Header, type PageId } from './components/Header'
import { HomeBtsCarousel } from './components/HomeBtsCarousel'
import { LiveHudBar } from './components/LiveHudBar'
import { LocationSocialBlock } from './components/LocationSocialBlock'
import { LucasMiniAssistant } from './components/LucasMiniAssistant'
import { Preloader } from './components/Preloader'
import { ProductionProcessSection } from './components/ProductionProcessSection'
import { VideoLightbox } from './components/VideoLightbox'
import { ZaloQrModal } from './components/ZaloQrModal'
import { usePreferences } from './context/PreferencesContext'
import { ARTICLES } from './data/articles'
import { PHOTO_ALBUMS } from './data/photos'
import { HERO_SHOWREEL, SELECTED_WORKS, type ProjectItem } from './data/projects'
import { BRAND_LOGOS_TIER1, BRAND_LOGOS_TIER2, SITE_INFO } from './data/site'
import type { TeamMember } from './data/team'
import { AboutPage } from './pages/AboutPage'
import { ArticlesPage } from './pages/ArticlesPage'
import { ContactPage } from './pages/ContactPage'
import { ExpertisePage } from './pages/ExpertisePage'
import { GalleryPage } from './pages/GalleryPage'
import { PhotoPage } from './pages/PhotoPage'
import { ProjectsHubPage } from './pages/ProjectsHubPage'
import { TeamPage } from './pages/TeamPage'
import { handleMediaErrorWithFlatFallback } from './utils/mediaFallback'
import { mapProjectToBriefPrefill, type BriefPrefill } from './utils/projectCredits'
import { buildHashUrl, getPageSeoMeta, parseHashRoute } from './utils/routing'
import { parseVideoUrl } from './utils/video'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

const FEATURED_WORK_IDS = [
  'dtap-pmc-live-album',
  'tvc-the-coffee-factory',
  'clinlab-can-tho',
  'recap-yep-atad-2026',
  'recap-kokomi',
  'tvc-bullsoneshot-phu-gia-xanh',
]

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

function findWorkIndexBySlug(slug: string | null): number | null {
  if (!slug) return null
  const idx = SELECTED_WORKS.findIndex((w) => w.id === slug)
  return idx >= 0 ? idx : null
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

export function App() {
  const { lang, theme } = usePreferences()
  const initialRoute = useMemo(() => parseHashRoute(window.location.hash), [])
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page)
  const [routeSlug, setRouteSlug] = useState<string | null>(initialRoute.slug)
  const [selectedWorkIndex, setSelectedWorkIndex] = useState<number | null>(() =>
    initialRoute.page === 'works' || initialRoute.page === 'albums'
      ? findWorkIndexBySlug(initialRoute.slug)
      : null
  )
  const [initialTrackIndex, setInitialTrackIndex] = useState(0)
  const [initialImageIndex, setInitialImageIndex] = useState(0)
  const [initialLedMode, setInitialLedMode] = useState<'wall' | 'single' | undefined>(() => {
    if (initialRoute.page === 'works' || initialRoute.page === 'albums') {
      const idx = findWorkIndexBySlug(initialRoute.slug)
      if (idx !== null && SELECTED_WORKS[idx]?.ledWall) return 'wall'
    }
    return undefined
  })
  const [heroLightboxOpen, setHeroLightboxOpen] = useState(false)
  const [zaloOpen, setZaloOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [viewMode, setViewMode] = useState<'albums' | 'clean' | 'index'>('albums')
  const [hoveredIndexWorkId, setHoveredIndexWorkId] = useState<string | null>(null)
  const [briefPrefill, setBriefPrefill] = useState<BriefPrefill | null>(null)
  const [loaderReplayKey, setLoaderReplayKey] = useState(0)

  const filteredWorks = useMemo(() => {
    const group = FILTER_GROUPS.find((g) => g.id === activeFilter) ?? FILTER_GROUPS[0]
    return SELECTED_WORKS.filter(group.match)
  }, [activeFilter])

  const featuredWorks = useMemo(() => {
    const picks = FEATURED_WORK_IDS.map((id) => SELECTED_WORKS.find((w) => w.id === id)).filter(
      (item): item is ProjectItem => Boolean(item)
    )
    return picks.length > 0 ? picks : SELECTED_WORKS.slice(0, 6)
  }, [])

  const pushRouteHash = useCallback((page: PageId, slug?: string | null) => {
    const nextHash = buildHashUrl(page, slug)
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
  }, [])

  const navigate = useCallback(
    (page: PageId, opts?: { sectionId?: string; slug?: string | null }) => {
      const nextSlug = opts?.slug ?? null
      setActivePage(page)
      setRouteSlug(nextSlug)
      setHeroLightboxOpen(false)

      if (page === 'works' || page === 'albums') {
        setViewMode(page === 'albums' ? 'albums' : 'albums')
        setActiveFilter('ALL')
        setSelectedWorkIndex(findWorkIndexBySlug(nextSlug))
      } else {
        setSelectedWorkIndex(null)
        if (page === 'home') {
          setViewMode('albums')
          setActiveFilter('ALL')
        }
      }

      pushRouteHash(page, nextSlug)

      if (opts?.sectionId) {
        window.setTimeout(() => {
          document.getElementById(opts.sectionId!)?.scrollIntoView({ behavior: 'smooth' })
        }, 120)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [pushRouteHash]
  )

  const startBriefWithPrefill = useCallback(
    (prefill: BriefPrefill) => {
      setHeroLightboxOpen(false)
      setSelectedWorkIndex(null)
      setBriefPrefill({ ...prefill })
      navigate('contact')
    },
    [navigate]
  )

  const handleBookSimilarProject = useCallback(
    (project: ProjectItem) => {
      startBriefWithPrefill(mapProjectToBriefPrefill(project))
    },
    [startBriefWithPrefill]
  )

  const handleBookCrewMember = useCallback(
    (member: TeamMember) => {
      const fullName = `${member.firstName} ${member.lastName}`
      startBriefWithPrefill({
        deliverableVi: 'TVC / Viral Video',
        deliverableEn: 'TVC / Viral Video',
        budgetM: 60,
        noteVi: `Yêu cầu ekip cùng ${fullName} (${member.role.vi}). Mình muốn kiểm tra lịch trống và trao đổi scope sản xuất.`,
        noteEn: `Requesting crew availability with ${fullName} (${member.role.en}). Looking to discuss schedule and production scope.`,
      })
    },
    [startBriefWithPrefill]
  )

  const openWorkInLightbox = useCallback(
    (
      indexInFiltered: number,
      opts?: {
        trackIndex?: number
        imageIndex?: number
        ledMode?: 'wall' | 'single'
        useAllList?: boolean
      }
    ) => {
      const sourceList = opts?.useAllList ? SELECTED_WORKS : filteredWorks
      const work = sourceList[indexInFiltered]
      if (!work) return
      if (opts?.useAllList) {
        setActiveFilter('ALL')
      }
      setInitialTrackIndex(opts?.trackIndex ?? 0)
      setInitialImageIndex(opts?.imageIndex ?? 0)
      setInitialLedMode(opts?.ledMode ?? (work.ledWall ? 'wall' : undefined))
      setSelectedWorkIndex(indexInFiltered)
      setRouteSlug(work.id)
      const targetPage: PageId = activePage === 'albums' ? 'albums' : 'works'
      pushRouteHash(targetPage, work.id)
    },
    [activePage, filteredWorks, pushRouteHash]
  )

  const selectPhotoSlug = useCallback(
    (slug: string | null) => {
      setRouteSlug(slug)
      pushRouteHash('photo', slug)
    },
    [pushRouteHash]
  )

  const selectArticleSlug = useCallback(
    (slug: string | null) => {
      setRouteSlug(slug)
      pushRouteHash('articles', slug)
    },
    [pushRouteHash]
  )

  // Sync browser Back/Forward hash & popstate navigation
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseHashRoute(window.location.hash)
      setActivePage(parsed.page)
      setRouteSlug(parsed.slug)
      setHeroLightboxOpen(false)

      if (parsed.page === 'works' || parsed.page === 'albums') {
        setActiveFilter('ALL')
        const workIdx = findWorkIndexBySlug(parsed.slug)
        setSelectedWorkIndex(workIdx)
        setInitialTrackIndex(0)
        setInitialImageIndex(0)
        setInitialLedMode(
          workIdx !== null && SELECTED_WORKS[workIdx]?.ledWall ? 'wall' : undefined
        )
      } else {
        setSelectedWorkIndex(null)
      }
      if (!parsed.slug) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    window.addEventListener('hashchange', syncFromLocation)
    window.addEventListener('popstate', syncFromLocation)
    return () => {
      window.removeEventListener('hashchange', syncFromLocation)
      window.removeEventListener('popstate', syncFromLocation)
    }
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

  // Dynamic page title, OpenGraph, and canonical URL sync
  useEffect(() => {
    let detailTitle: string | null = null
    if (activeLightboxProject && !heroLightboxOpen) {
      detailTitle = activeLightboxProject.title
    } else if (activePage === 'photo' && routeSlug) {
      detailTitle = PHOTO_ALBUMS.find((a) => a.slug === routeSlug)?.title ?? null
    } else if (activePage === 'articles' && routeSlug) {
      detailTitle = ARTICLES.find((a) => a.slug === routeSlug)?.title[lang] ?? null
    }

    const seo = getPageSeoMeta(activePage, lang, detailTitle)
    document.title = seo.title
    document.documentElement.lang = lang
    upsertMeta('name', 'description', seo.description)
    upsertMeta('property', 'og:title', seo.title)
    upsertMeta('property', 'og:description', seo.description)
    upsertMeta('property', 'og:url', window.location.href)
    upsertMeta('name', 'twitter:title', seo.title)
    upsertMeta('name', 'twitter:description', seo.description)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = window.location.origin + window.location.pathname
  }, [activePage, routeSlug, lang, activeLightboxProject, heroLightboxOpen])

  const closeLightbox = () => {
    const wasProjectOpen = selectedWorkIndex !== null
    setHeroLightboxOpen(false)
    setSelectedWorkIndex(null)
    setInitialTrackIndex(0)
    setInitialImageIndex(0)
    setInitialLedMode(undefined)
    if (wasProjectOpen) {
      setRouteSlug(null)
      pushRouteHash(activePage, null)
    }
  }

  const handlePrevWork = () => {
    if (selectedWorkIndex === null || filteredWorks.length === 0) return
    const nextIdx = (selectedWorkIndex - 1 + filteredWorks.length) % filteredWorks.length
    const work = filteredWorks[nextIdx]
    setSelectedWorkIndex(nextIdx)
    if (work) {
      setRouteSlug(work.id)
      pushRouteHash(activePage === 'albums' ? 'albums' : 'works', work.id)
    }
  }

  const handleNextWork = () => {
    if (selectedWorkIndex === null || filteredWorks.length === 0) return
    const nextIdx = (selectedWorkIndex + 1) % filteredWorks.length
    const work = filteredWorks[nextIdx]
    setSelectedWorkIndex(nextIdx)
    if (work) {
      setRouteSlug(work.id)
      pushRouteHash(activePage === 'albums' ? 'albums' : 'works', work.id)
    }
  }

  const getThumbnail = (work: ProjectItem) => {
    if (work.thumbnail) return work.thumbnail
    const parsed = parseVideoUrl(work.videoUrl)
    if (parsed.provider === 'youtube') return parsed.thumbnailUrl
    if (parsed.provider === 'gdrive') return parsed.thumbnailUrl
    return ''
  }

  const renderWorksBlock = (isDedicatedPage: boolean) => {
    if (!isDedicatedPage) {
      return (
        <section
          id="works"
          className="scroll-mt-[96px] md:scroll-mt-[84px] px-3.5 md:px-10 pb-14 md:pb-28 max-w-[1440px] mx-auto"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6 mb-6 md:mb-10 px-0.5 sm:px-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_CINEMA }}
            >
              <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-1.5 sm:mb-3">
                [ {String(featuredWorks.length).padStart(2, '0')} / {SELECTED_WORKS.length}{' '}
                {lang === 'vi' ? 'DỰ ÁN TIÊU BIỂU' : 'FEATURED PICKS'} ]
              </p>
              <h2 className="text-[32px] sm:text-[56px] md:text-[68px] font-bold uppercase leading-[0.98] tracking-[-0.03em]">
                <span className="text-[#E34510]">
                  {lang === 'vi' ? 'DỰ ÁN' : 'FEATURED'}
                </span>{' '}
                <span className="text-[#F3F4F6]">
                  {lang === 'vi' ? 'NỔI BẬT' : 'WORKS'}
                </span>
              </h2>
            </motion.div>

            <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#666666] max-w-sm lg:text-right">
              {lang === 'vi'
                ? '6 dự án đại diện các hạng mục chủ lực. Bấm xem ngay hoặc mở kho đầy đủ bên dưới.'
                : '6 signature works across core disciplines. Click to play or open the full archive below.'}
            </p>
          </div>

          <div
            data-testid="featured-works-grid"
            className="grid grid-cols-2 lg:grid-cols-3 gap-x-2.5 sm:gap-x-5 gap-y-5 sm:gap-y-10"
          >
            {featuredWorks.map((work, idx) => {
              const globalIdx = SELECTED_WORKS.findIndex((w) => w.id === work.id)
              const thumb = getThumbnail(work)
              const countLabel = work.tracks
                ? `${work.tracks.length} ${lang === 'vi' ? 'VIDEOS' : 'VIDEOS'}`
                : work.images
                ? `${work.images.length} POSTERS`
                : work.badge || (lang === 'vi' ? 'PHIM ĐƠN' : 'SINGLE CUT')
              return (
                <motion.button
                  key={work.id}
                  type="button"
                  data-cursor="WATCH"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((idx % 3) * 0.05, 0.15),
                    ease: EASE_CINEMA,
                  }}
                  onClick={() =>
                    openWorkInLightbox(globalIdx, {
                      trackIndex: 0,
                      ledMode: work.ledWall ? 'wall' : undefined,
                      useAllList: true,
                    })
                  }
                  className="group flex flex-col text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                >
                  {/* Division-style unobstructed 16:9 cinema frame */}
                  <div className="relative w-full aspect-video bg-[#050505] border border-[#313131]/70 group-hover:border-[#E34510] transition-colors overflow-hidden">
                    {thumb && (
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        onError={(e) =>
                          handleMediaErrorWithFlatFallback(e, (img) => {
                            img.style.display = 'none'
                          })
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                    {/* Mobile touch play badge */}
                    <span className="sm:hidden absolute bottom-1.5 left-1.5 inline-flex items-center justify-center w-6 h-6 bg-black/75 border border-white/50">
                      <Play className="w-2.5 h-2.5 fill-[#E34510] text-[#E34510] ml-0.5" />
                    </span>
                    <div className="hidden sm:flex absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 px-4 py-2 bg-black/80 border border-[#F3F4F6]/70 font-mono-label text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3F4F6]">
                        <Play className="w-3 h-3 fill-[#E34510] text-[#E34510]" />
                        <span>{lang === 'vi' ? 'XEM NGAY' : 'WATCH'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Clean unboxed editorial metadata strip below frame */}
                  <div className="pt-2 sm:pt-3.5 pb-1.5 sm:pb-2 border-b border-[#313131]/80 group-hover:border-[#E34510]/60 transition-colors flex flex-col gap-1 sm:gap-1.5">
                    <div className="flex items-center justify-between gap-1.5 sm:gap-2 font-mono-label text-[8px] sm:text-[9.5px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#666666]">
                      <span className="truncate">
                        <span className="text-[#E34510] font-bold tabular-nums mr-1 sm:mr-1.5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        / {work.category}
                      </span>
                      <span className="hidden sm:inline shrink-0 tabular-nums text-[#BDBDBD]">
                        {countLabel}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-1.5 sm:gap-3">
                      <span className="text-[12px] sm:text-[15px] md:text-[16px] font-bold uppercase tracking-[0.01em] leading-snug text-[#F3F4F6] group-hover:text-[#E34510] transition-colors line-clamp-2 sm:line-clamp-1">
                        {work.title}
                      </span>
                      <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#666666] group-hover:text-[#E34510] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                    </div>
                    <span className="font-mono-label text-[8.5px] sm:text-[10px] tracking-[0.08em] sm:tracking-[0.1em] text-[#666666] truncate">
                      {work.client || work.category}
                    </span>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* High-impact 2-Column Cinema Archive Gateway */}
          <div
            data-testid="featured-works-cta-gateway"
            className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5"
          >
            <button
              type="button"
              onClick={() => navigate('albums')}
              className="group relative flex flex-col justify-between p-5 sm:p-7 md:p-8 bg-[#E34510] hover:bg-[#f25924] text-left transition-all duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="flex items-start justify-between gap-4 mb-5 sm:mb-7">
                <div className="inline-flex items-center gap-2 font-mono-label text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/90">
                  <Film className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'vi' ? '01 · DANH MỤC VIDEO ĐẦY ĐỦ' : '01 · COMPLETE FILM ARCHIVE'}
                  </span>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 bg-black/20 group-hover:bg-black/35 text-white transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[20px] sm:text-[26px] md:text-[30px] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-white">
                    {lang === 'vi'
                      ? `TẤT CẢ ${SELECTED_WORKS.length} DỰ ÁN`
                      : `ALL ${SELECTED_WORKS.length} PROJECTS`}
                  </p>
                  <span className="font-mono-label text-[24px] sm:text-[32px] font-bold leading-none text-white/30 group-hover:text-white/55 transition-colors tabular-nums shrink-0">
                    {SELECTED_WORKS.length}+
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] sm:text-[13.5px] leading-relaxed text-white/90 max-w-md">
                  {lang === 'vi'
                    ? 'Xem trọn bộ TVC, Live Performance, Event Recap, Short Clip 9:16 và Visual LED sân khấu.'
                    : 'Browse all TVCs, Live Performances, Event Recaps, 9:16 Short Clips and Stage Visual LED.'}
                </p>
                <div className="mt-4 pt-3.5 border-t border-white/25 inline-flex items-center gap-2 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                  <span>{lang === 'vi' ? 'MỞ DANH SÁCH 42 DỰ ÁN' : 'EXPLORE ALL 42 WORKS'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('projects')}
              className="group relative flex flex-col justify-between p-5 sm:p-7 md:p-8 bg-[#080808] border border-[#313131] hover:border-[#E34510] text-left transition-all duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E34510]"
            >
              <div className="flex items-start justify-between gap-4 mb-5 sm:mb-7">
                <div className="inline-flex items-center gap-2 font-mono-label text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#E34510]">
                  <Camera className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'vi' ? '02 · KHO PHIM & NHIẾP ẢNH' : '02 · FILM & PHOTO VAULT'}
                  </span>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border border-[#313131] group-hover:border-[#E34510] group-hover:bg-[#E34510] text-[#F3F4F6] group-hover:text-white transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[20px] sm:text-[26px] md:text-[30px] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors">
                    {lang === 'vi' ? 'KHO VIDEO & ẢNH NỔI BẬT' : 'VIDEO & PHOTO ARCHIVE'}
                  </p>
                  <span className="font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666] group-hover:text-[#E34510] transition-colors tabular-nums shrink-0">
                    {SELECTED_WORKS.length}V · {PHOTO_ALBUMS.length}P
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#BDBDBD] max-w-md">
                  {lang === 'vi'
                    ? `Chọn nhanh giữa ${SELECTED_WORKS.length} dự án phim thương mại và ${PHOTO_ALBUMS.length} bộ ảnh chụp thương hiệu, sự kiện.`
                    : `Switch seamlessly between ${SELECTED_WORKS.length} video productions and ${PHOTO_ALBUMS.length} commercial photo albums.`}
                </p>
                <div className="mt-4 pt-3.5 border-t border-[#313131] group-hover:border-[#E34510]/50 inline-flex items-center gap-2 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#E34510]">
                  <span>{lang === 'vi' ? 'KHÁM PHÁ KHO TƯ LIỆU' : 'OPEN FULL ARCHIVE'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          </div>
        </section>
      )
    }

    const headingTag = (
      <h1 className="text-[36px] sm:text-[60px] md:text-[76px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
        <span className="text-[#E34510]">
          {lang === 'vi'
            ? viewMode === 'albums'
              ? 'DANH MỤC'
              : 'DỰ ÁN'
            : viewMode === 'albums'
            ? 'PROJECT'
            : 'SELECTED'}
        </span>{' '}
        <span className="text-[#F3F4F6]">
          {lang === 'vi'
            ? viewMode === 'albums'
              ? 'DỰ ÁN'
              : 'TIÊU BIỂU'
            : viewMode === 'albums'
            ? 'ALBUMS'
            : 'WORKS'}
        </span>
      </h1>
    )

    return (
      <section
        id="works"
        className="pt-[102px] md:pt-[148px] pb-20 md:pb-24 px-3.5 sm:px-4 md:px-10 max-w-[1440px] mx-auto"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 md:mb-10 px-0.5 sm:px-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_CINEMA }}
          >
            {isDedicatedPage && (
              <div className="mb-4 sm:mb-5 inline-flex items-center border border-[#313131] p-1 gap-1 bg-[#050505]">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] bg-[#E34510] text-white cursor-default"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'VIDEO / PHIM' : 'VIDEO / FILM'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('photo')}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 font-mono-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666] hover:text-[#F3F4F6] transition-colors cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'CHỤP ẢNH' : 'PHOTOGRAPHY'}</span>
                </button>
              </div>
            )}
            {isDedicatedPage && (
              <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3">
                [{' '}
                {lang === 'vi'
                  ? viewMode === 'albums'
                    ? 'PHÂN LOẠI THEO HẠNG MỤC'
                    : 'TOÀN BỘ DỰ ÁN'
                  : viewMode === 'albums'
                  ? 'CATEGORY ARCHIVE'
                  : 'ALL PROJECTS'}{' '}
                · {SELECTED_WORKS.length} {lang === 'vi' ? 'DỰ ÁN' : 'ITEMS'} ]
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
              {lang === 'vi' ? 'THEO HẠNG MỤC' : 'ALBUMS'}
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
              {lang === 'vi' ? 'LƯỚI HÌNH' : 'CLEAN'}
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
              {lang === 'vi' ? 'DANH SÁCH' : 'INDEX N°'}
            </button>
          </div>
        </div>

        {/* Filter bar (hidden in Albums mode) — single-row scrollable on mobile */}
        {viewMode !== 'albums' && (
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar items-center gap-x-4 sm:gap-x-5 gap-y-2 mb-5 sm:mb-6 px-1 border-b border-[#313131] pb-3.5 sm:pb-4">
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
                  className={`relative font-mono-label text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'text-[#F3F4F6] font-bold' : 'text-[#666666] hover:text-[#BDBDBD]'
                  }`}
                >
                  <span>
                    {lang === 'vi' && group.id === 'ALL'
                      ? 'TẤT CẢ'
                      : lang === 'vi' && group.id === 'FILM'
                      ? 'PHIM ĐIỆN ẢNH'
                      : group.label}
                  </span>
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
                      className="block absolute -bottom-[15px] sm:-bottom-[17px] left-0 right-0 h-[1px] bg-[#E34510]"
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
                      {String(items.length).padStart(2, '0')}{' '}
                      {lang === 'vi' ? 'DỰ ÁN' : `ALBUM${items.length > 1 ? 'S' : ''}`} ·{' '}
                      {String(totalUnits).padStart(2, '0')}{' '}
                      {lang === 'vi' ? 'TÁC PHẨM' : 'ITEMS'}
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
                                  onClick={() =>
                                    openWorkInLightbox(globalIdx, {
                                      trackIndex: trackIdx,
                                      useAllList: true,
                                    })
                                  }
                                  className="group relative aspect-[9/16] bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                                >
                                  {tThumb && (
                                    <img
                                      src={tThumb}
                                      alt=""
                                      loading="lazy"
                                      onError={(e) =>
                                        handleMediaErrorWithFlatFallback(e, (img) => {
                                          img.style.display = 'none'
                                        })
                                      }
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
                              onClick={() =>
                                openWorkInLightbox(globalIdx, {
                                  trackIndex: 0,
                                  useAllList: true,
                                })
                              }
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
                              onClick={() =>
                                openWorkInLightbox(globalIdx, {
                                  imageIndex: imgIdx,
                                  useAllList: true,
                                })
                              }
                              className="group relative aspect-[2/3] bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors overflow-hidden text-left cursor-pointer"
                            >
                              <img
                                src={poster.src}
                                alt={poster.title || poster.caption}
                                loading="lazy"
                                onError={(e) => handleMediaErrorWithFlatFallback(e)}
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
                          onClick={() =>
                            openWorkInLightbox(globalIdx, {
                              trackIndex: 0,
                              ledMode: work.ledWall ? 'wall' : undefined,
                              useAllList: true,
                            })
                          }
                          className="group flex flex-col text-left bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                        >
                          <div className="relative w-full aspect-video bg-black overflow-hidden">
                            {thumb && (
                              <img
                                src={thumb}
                                alt=""
                                loading="lazy"
                                onError={(e) =>
                                  handleMediaErrorWithFlatFallback(e, (img) => {
                                    img.style.display = 'none'
                                  })
                                }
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
        ) : viewMode === 'index' ? (
          /* Iconoclast-inspired Oversized Editorial Index Roster with Sticky Cinema Preview */
          (() => {
            const previewWork =
              filteredWorks.find((w) => w.id === hoveredIndexWorkId) ?? filteredWorks[0] ?? null
            const previewIdx = previewWork
              ? filteredWorks.findIndex((w) => w.id === previewWork.id)
              : -1
            const previewThumb = previewWork ? getThumbnail(previewWork) : ''

            return (
              <div
                data-testid="iconoclast-index-roster"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
              >
                <div className="lg:col-span-8 border-t border-[#313131] divide-y divide-[#313131]/75">
                  {filteredWorks.map((work, idx) => {
                    const isHovered = previewWork?.id === work.id
                    const countLabel = work.tracks
                      ? `${work.tracks.length} VIDEOS`
                      : work.images
                      ? `${work.images.length} POSTERS`
                      : work.badge || '1 FILM'
                    return (
                      <button
                        key={work.id}
                        type="button"
                        data-cursor="WATCH"
                        onMouseEnter={() => setHoveredIndexWorkId(work.id)}
                        onFocus={() => setHoveredIndexWorkId(work.id)}
                        onClick={() => openWorkInLightbox(idx)}
                        className="group w-full py-4 sm:py-5 px-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-5 text-left transition-colors hover:bg-white/[0.025] cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                      >
                        <div className="flex items-baseline gap-3.5 sm:gap-5 min-w-0 flex-1">
                          <span
                            className={`font-mono-label text-[11px] tabular-nums shrink-0 transition-colors ${
                              isHovered ? 'text-[#E34510] font-bold' : 'text-[#666666]'
                            }`}
                          >
                            N°{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`text-[16px] sm:text-[21px] md:text-[24px] font-bold uppercase tracking-[-0.015em] leading-snug transition-colors line-clamp-1 ${
                              isHovered
                                ? 'text-[#E34510]'
                                : 'text-[#F3F4F6] group-hover:text-[#E34510]'
                            }`}
                          >
                            {work.title}
                          </span>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 pl-9 sm:pl-0 shrink-0 font-mono-label text-[10px] uppercase tracking-[0.14em]">
                          <span className="text-[#BDBDBD] truncate max-w-[160px]">
                            {work.client || work.category}
                          </span>
                          <span className="text-[#666666] tabular-nums hidden md:inline">
                            {countLabel}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#666666] group-hover:text-[#E34510] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Sticky Desktop Frame Preview (Iconoclast / Division cue) */}
                {previewWork && (
                  <aside className="hidden lg:flex lg:col-span-4 sticky top-28 flex-col gap-3.5">
                    <button
                      type="button"
                      data-cursor="WATCH"
                      onClick={() => previewIdx >= 0 && openWorkInLightbox(previewIdx)}
                      className="group relative w-full aspect-video bg-[#050505] border border-[#313131] hover:border-[#E34510] overflow-hidden cursor-pointer text-left transition-colors"
                      aria-label={
                        lang === 'vi'
                          ? `Phát ${previewWork.title}`
                          : `Play ${previewWork.title}`
                      }
                    >
                      {previewThumb ? (
                        <img
                          key={previewWork.id}
                          src={previewThumb}
                          alt=""
                          onError={(e) =>
                            handleMediaErrorWithFlatFallback(e, (img) => {
                              img.style.display = 'none'
                            })
                          }
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center">
                          <Film className="w-7 h-7 text-[#313131]" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 bg-black/80 border border-[#F3F4F6]/60 group-hover:border-[#E34510] font-mono-label text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#F3F4F6]">
                        <Play className="w-3 h-3 fill-[#E34510] text-[#E34510]" />
                        <span>{lang === 'vi' ? 'MỞ PHIM' : 'PLAY FILM'}</span>
                      </span>
                    </button>

                    <div className="border-t border-[#313131] pt-3 flex flex-col gap-1">
                      <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#E34510]">
                        {previewWork.category}
                        {previewWork.client ? ` · ${previewWork.client}` : ''}
                      </p>
                      <p className="text-[15px] font-bold uppercase leading-snug text-[#F3F4F6]">
                        {previewWork.title}
                      </p>
                      {previewWork.description && (
                        <p className="text-[12.5px] leading-relaxed text-[#BDBDBD] line-clamp-3 mt-1">
                          {previewWork.description}
                        </p>
                      )}
                    </div>
                  </aside>
                )}
              </div>
            )
          })()
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-[4px]">
            {filteredWorks.map((work, idx) => {
              const thumb = getThumbnail(work)
              const hasMedia = Boolean(
                work.videoUrl.trim() || (work.images && work.images.length > 0)
              )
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
                    onClick={() => openWorkInLightbox(idx)}
                    className="work-card group relative block w-full aspect-video bg-[#050505] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                    aria-label={lang === 'vi' ? `Xem dự án ${work.title}` : `View project ${work.title}`}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        onError={(e) =>
                          handleMediaErrorWithFlatFallback(e, (img) => {
                            img.style.display = 'none'
                          })
                        }
                        className="work-card-img w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0a0a0a]" />
                    )}

                    {/* Always-readable compact mobile scrim on touch screens */}
                    <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent flex flex-col justify-end p-2 text-left">
                      <span className="font-mono-label text-[7.5px] uppercase tracking-[0.14em] text-[#E34510] truncate">
                        {work.category}
                      </span>
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.02em] text-[#F3F4F6] leading-tight line-clamp-1">
                        {work.title}
                      </span>
                    </div>

                    <div className="hidden sm:flex absolute inset-0 bg-black/0 group-hover:bg-black/62 transition-colors duration-350 flex-col items-center justify-center p-4 text-center">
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

      <main className="relative z-10 pb-8 md:pb-12 overflow-x-clip">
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
                className="pt-[96px] md:pt-[118px] px-3.5 sm:px-4 md:px-10 max-w-[1440px] mx-auto"
              >
                <motion.button
                  type="button"
                  data-cursor="WATCH"
                  onClick={() => setHeroLightboxOpen(true)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.15, ease: EASE_CINEMA }}
                  className="group relative block w-full aspect-[16/9] bg-[#050505] overflow-hidden cursor-pointer border border-[#313131]/60 md:rounded-[2px] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
                  aria-label={lang === 'vi' ? 'Phát Showreel của Lucas Tran' : 'Play Lucas Tran Showreel'}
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

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
                  {/* Mobile touch-friendly Play Showreel button */}
                  <div className="sm:hidden absolute bottom-2.5 left-2.5 inline-flex items-center gap-2 px-3 py-1.5 border border-[#F3F4F6]/70 bg-black/75 backdrop-blur-sm">
                    <Play className="w-3 h-3 fill-[#E34510] text-[#E34510]" />
                    <span className="font-mono-label text-[9px] font-bold uppercase tracking-[0.18em] text-[#F3F4F6]">
                      {lang === 'vi' ? 'XEM SHOWREEL' : 'PLAY SHOWREEL'}
                    </span>
                  </div>
                  <div className="hidden sm:flex absolute inset-0 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/35">
                    <div className="inline-flex items-center gap-3 px-6 py-3 border border-[#F3F4F6]/80 bg-black/60 backdrop-blur-sm">
                      <Play className="w-4 h-4 fill-[#E34510] text-[#E34510]" />
                      <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#F3F4F6]">
                        {lang === 'vi' ? 'XEM SHOWREEL' : 'PLAY SHOWREEL'}
                      </span>
                    </div>
                  </div>
                </motion.button>
              </section>

              {/* 2. INTRO STATEMENT — Side-by-side miniature desktop layout on mobile */}
              <section id="about" className="scroll-mt-[96px] md:scroll-mt-[84px] px-3.5 sm:px-5 md:px-10 py-8 md:py-28 max-w-[1440px] mx-auto">
                <div className="grid grid-cols-12 gap-x-3.5 gap-y-5 md:gap-x-10 lg:gap-x-14 md:gap-y-6 items-start md:items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: EASE_CINEMA }}
                    className="col-span-5 md:col-span-5 md:row-span-2 flex flex-col items-start gap-2 sm:gap-3"
                  >
                    <div className="w-full max-w-[300px] sm:max-w-[420px] md:max-w-[480px] aspect-[4/5] sm:aspect-square bg-[#050505] border border-[#313131] overflow-hidden">
                      <img
                        src="/lucas-bjj.jpg"
                        alt="Lucas Tran"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <span className="font-mono-label text-[8px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#666666]">
                        [ {SITE_INFO.role} ]
                      </span>
                      <span className="hidden sm:inline font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#444444]">
                        SONY FX3 · SAIGON, VN
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: EASE_CINEMA }}
                    className="col-span-7 md:col-span-7 max-w-[640px] self-center"
                  >
                    <blockquote className="relative border-l-2 border-[#E34510] pl-3 sm:pl-6 py-0.5 sm:py-1">
                      <p className="text-[13.5px] sm:text-[20px] md:text-[23px] font-medium italic leading-[1.45] sm:leading-[1.52] text-[#F3F4F6]">
                        <span className="text-[#E34510] font-bold not-italic mr-1 text-[1.15em] leading-none">“</span>
                        {lang === 'vi'
                          ? SITE_INFO.introQuoteVi
                          : 'I have always been drawn to the idea of layered realities. Audiences can instantly tell when footage carries real human breath versus a lifeless stack of pixels.'}
                        <span className="text-[#E34510] font-bold not-italic ml-1 text-[1.15em] leading-none">”</span>
                      </p>
                      <footer className="mt-2 sm:mt-2.5 font-mono-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#666666]">
                        {lang === 'vi'
                          ? '— LUCAS TRAN · GHI CHÚ ĐẠO DIỄN'
                          : "— LUCAS TRAN · DIRECTOR'S NOTE"}
                      </footer>
                    </blockquote>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: EASE_CINEMA }}
                    className="col-span-12 md:col-span-7 max-w-[640px]"
                  >
                    <p className="text-[13.5px] sm:text-[15px] md:text-[16px] leading-[1.6] sm:leading-[1.65] text-[#BDBDBD]">
                      {lang === 'vi'
                        ? SITE_INFO.introBioVi
                        : 'Over 4 years hands-on in Saigon producing TVCs, Viral Videos, Short-form Content, Live Performances and Photography — guiding brands from concept to final frame.'}
                    </p>

                    {/* Studio-grade Discipline Selector Cards */}
                    <div className="mt-4 sm:mt-8 grid grid-cols-2 gap-2.5 sm:gap-3.5">
                      <button
                        type="button"
                        onClick={() => navigate('works')}
                        className="group relative p-3.5 sm:p-5 bg-[#E34510] hover:bg-[#f25924] text-left transition-all duration-300 cursor-pointer overflow-hidden"
                      >
                        <div className="flex items-start justify-between mb-3 sm:mb-6">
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
                        <div className="flex items-start justify-between mb-3 sm:mb-6">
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
                      className="mt-4 sm:mt-5 inline-flex items-center gap-2 font-mono-label text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#E34510] hover:text-[#F3F4F6] transition-colors cursor-pointer"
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
              <section id="brands" className="scroll-mt-[96px] md:scroll-mt-[84px] px-3.5 sm:px-4 md:px-10 py-10 md:py-24 max-w-[1440px] mx-auto">
                <motion.div
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, ease: EASE_CINEMA }}
                  className="mb-6 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 px-0.5 sm:px-1"
                >
                  <div>
                    <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-1.5 sm:mb-2">
                      [{' '}
                      {lang === 'vi'
                        ? '18+ THƯƠNG HIỆU & ĐỐI TÁC ĐỒNG HÀNH'
                        : '18+ BRANDS & CLIENTS · TIERED ARCHIVE'}{' '}
                      ]
                    </p>
                    <h2 className="text-[28px] sm:text-[42px] md:text-[48px] font-bold uppercase leading-[1.02] tracking-[-0.02em]">
                      <span className="text-[#F3F4F6]">
                        {lang === 'vi' ? 'KHÁCH HÀNG' : 'COLLAB WITH'}
                      </span>{' '}
                      <span className="text-[#E34510]">
                        {lang === 'vi' ? 'THƯƠNG HIỆU' : 'BRANDS'}
                      </span>
                    </h2>
                  </div>
                  <p className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                    {lang === 'vi'
                      ? 'RÊ CHUỘT ĐỂ TẠM DỪNG · XẾP THEO QUY MÔ'
                      : 'HOVER TO PAUSE · SORTED BY SCALE'}
                  </p>
                </motion.div>

                <div className="border-t border-b border-[#313131] divide-y divide-[#313131]/70">
                  {/* Row 1: Tier 1 Global & National Giants (Continuous Scroll Left) */}
                  <div className="brand-marquee-mask overflow-hidden py-5 md:py-10 select-none">
                    <div data-testid="brand-marquee-row-1" className="brand-marquee-left items-center">
                      {Array.from({ length: 2 }).map((_, loopIdx) => (
                        <div key={`t1-${loopIdx}`} className="flex items-center shrink-0">
                          {BRAND_LOGOS_TIER1.map((brand) => (
                            <div
                              key={`t1-${loopIdx}-${brand.name}`}
                              title={brand.name}
                              className="flex items-center justify-center px-5 sm:px-8 md:px-12 h-[38px] md:h-[48px] shrink-0"
                            >
                              <BrandMarqueeLogo brand={brand} tier={1} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Row 2: Tier 2 Entertainment, Consumer & Specialist Brands (Continuous Scroll Right) */}
                  <div className="brand-marquee-mask overflow-hidden py-5 md:py-10 select-none">
                    <div data-testid="brand-marquee-row-2" className="brand-marquee-right items-center">
                      {Array.from({ length: 2 }).map((_, loopIdx) => (
                        <div key={`t2-${loopIdx}`} className="flex items-center shrink-0">
                          {BRAND_LOGOS_TIER2.map((brand) => (
                            <div
                              key={`t2-${loopIdx}-${brand.name}`}
                              title={brand.name}
                              className="flex items-center justify-center px-5 sm:px-8 md:px-12 h-[36px] md:h-[44px] shrink-0"
                            >
                              <BrandMarqueeLogo brand={brand} tier={2} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 4.5 AGENCY PROOF, PRODUCTION PIPELINE & SCOPE SELECTOR (1820 Productions funnel) */}
              <ProductionProcessSection
                onSelectBriefPrefill={startBriefWithPrefill}
                onOpenContact={() => navigate('contact')}
              />

              {/* 5. THƯ VIỆN HẬU TRƯỜNG — Randomized Auto-Scrolling BTS Filmstrip */}
              <HomeBtsCarousel
                onOpenGallery={() => navigate('gallery')}
                onOpenGear={() => navigate('about', { sectionId: 'about-gear' })}
              />

              {/* Marquee */}
              <div className="border-t border-b border-[#313131] py-4 overflow-hidden select-none">
                <div className="marquee-track font-bold uppercase text-[22px] md:text-[32px] tracking-[0.04em] text-[#F3F4F6]/85">
                  {Array.from({ length: 2 }).map((_, loopIdx) => (
                    <div key={loopIdx} className="flex items-center shrink-0">
                      {(lang === 'vi'
                        ? [
                            'Ý TƯỞNG.',
                            'GHI HÌNH.',
                            'DỰNG PHIM.',
                            'CHỈNH MÀU.',
                            'BÀN GIAO.',
                            'TRUYỀN CẢM HỨNG.',
                          ]
                        : ['VISUALIZE.', 'RECORD.', 'EDIT.', 'GRADE.', 'DELIVER.', 'INSPIRE.']
                      ).map((word) => (
                        <span key={`${loopIdx}-${word}`} className="inline-flex items-center">
                          <span className="px-6 md:px-10">{word}</span>
                          <span className="text-[#E34510]">✳</span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. CONTACT TEASER */}
              <footer
                id="contact"
                className="px-4 sm:px-5 md:px-10 pt-12 md:pt-28 pb-12 md:pb-16 max-w-[1440px] mx-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
                  <div className="lg:col-span-5 flex flex-row lg:flex-col items-end lg:items-start justify-between gap-4">
                    <h2 className="text-[40px] sm:text-[62px] md:text-[72px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
                      {lang === 'vi' ? (
                        <>
                          <span className="block text-[#F3F4F6]">LIÊN HỆ</span>
                          <span className="block text-[#E34510]">HỢP TÁC</span>
                          <span className="block text-[#F3F4F6]">NGAY</span>
                        </>
                      ) : (
                        <>
                          <span className="block text-[#F3F4F6]">DROP</span>
                          <span className="block text-[#E34510]">US</span>
                          <span className="block text-[#F3F4F6]">A LINE</span>
                        </>
                      )}
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="lg:mt-8 inline-flex items-center gap-2 border border-[#E34510] bg-[#E34510]/10 hover:bg-[#E34510] text-[#F3F4F6] px-3.5 sm:px-5 py-2.5 sm:py-3 font-mono-label text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] transition-colors cursor-pointer shrink-0"
                    >
                      <span>{lang === 'vi' ? 'GỬI BRIEF' : 'SEND BRIEF'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>

                  <div className="lg:col-span-7 flex flex-col gap-7 sm:gap-10">
                    <div>
                      <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#666666] mb-3 sm:mb-5">
                        LUCAS TRAN PRODUCTIONS
                      </p>
                      <div className="flex flex-row items-center gap-4 sm:gap-8 border-b border-[#313131] pb-5 sm:pb-8">
                        <span className="text-[36px] sm:text-[48px] md:text-[60px] font-bold uppercase leading-none tracking-[-0.03em] text-[#F3F4F6] shrink-0">
                          LUCAS
                        </span>
                        <div className="flex flex-col gap-1 sm:gap-1.5 min-w-0">
                          <a
                            href={`mailto:${SITE_INFO.email}`}
                            className="text-[13.5px] sm:text-[16px] md:text-[18px] font-bold text-[#F3F4F6] hover:text-[#E34510] transition-colors break-all"
                          >
                            {SITE_INFO.email}
                          </a>
                          <a
                            href={`tel:${SITE_INFO.phoneHref}`}
                            className="text-[13.5px] sm:text-[16px] md:text-[18px] font-bold text-[#BDBDBD] hover:text-[#E34510] transition-colors"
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
                <div className="mt-10 sm:mt-16 pt-8 sm:pt-12 border-t border-[#313131] flex justify-center">
                  <img
                    src="/logolucas.png"
                    alt="Lucas Tran"
                    className={`w-full max-w-[340px] sm:max-w-[540px] md:max-w-[820px] h-auto object-contain select-none opacity-95 ${
                      theme === 'light' ? 'brightness-0' : ''
                    }`}
                  />
                </div>

                <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 pr-20 sm:pr-16 border-t border-[#313131] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#666666]">
                  <span>
                    © {new Date().getFullYear()} LUCAS TRAN.{' '}
                    {lang === 'vi' ? 'BẢN QUYỀN ĐƯỢC BẢO LƯU.' : 'ALL RIGHTS RESERVED.'}
                  </span>
                  <span>
                    {lang === 'vi'
                      ? 'ĐẠO DIỄN HÌNH ẢNH & SẢN XUẤT PHIM · SÀI GÒN'
                      : 'VIDEOGRAPHER & FILM PRODUCER · SAIGON'}
                  </span>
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
              <PhotoPage
                onGoVideo={() => navigate('works')}
                activeSlug={routeSlug}
                onSelectSlug={selectPhotoSlug}
              />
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
              <ArticlesPage activeSlug={routeSlug} onSelectSlug={selectArticleSlug} />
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
              <TeamPage onBookCrew={handleBookCrewMember} />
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
              <ContactPage onOpenZalo={() => setZaloOpen(true)} briefPrefill={briefPrefill} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <LiveHudBar onReplayLoader={() => setLoaderReplayKey((k) => k + 1)} />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={lang === 'vi' ? 'Cuộn lên đầu trang' : 'Scroll to top'}
        className={`fixed right-3 bottom-[84px] md:right-7 md:bottom-[152px] z-40 w-8 h-8 md:w-10 md:h-10 rounded-full border border-[#F3F4F6]/60 bg-black/75 backdrop-blur-sm flex items-center justify-center text-[#F3F4F6] hover:border-[#E34510] hover:text-[#E34510] transition-all duration-300 cursor-pointer ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[1.75]" />
      </button>

      <LucasMiniAssistant onGoContact={() => navigate('contact')} />

      <VideoLightbox
        project={activeLightboxProject}
        initialTrackIndex={initialTrackIndex}
        initialImageIndex={initialImageIndex}
        initialLedMode={initialLedMode}
        onClose={closeLightbox}
        onPrev={handlePrevWork}
        onNext={handleNextWork}
        hasMultiple={!heroLightboxOpen && filteredWorks.length > 1}
        onBookSimilar={handleBookSimilarProject}
      />

      <ZaloQrModal open={zaloOpen} onClose={() => setZaloOpen(false)} />
    </div>
  )
}

export default App

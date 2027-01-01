import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Link2 } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { ARTICLE_CATEGORIES, ARTICLES, type ArticleCategory, type ArticleItem } from '../data/articles'
import { copyToClipboard } from '../utils/clipboard'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'
import { ArticleCoverArtwork, getLocalizedArticleCategory } from '../components/ArticleCoverArtwork'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface TeamBtsPhoto {
  src: string
  fallbackSrc: string
  caption: { vi: string; en: string }
}

/**
 * Curated team BTS working photo pools grouped by filmmaking discipline.
 * Uses local /gallery/gallery-XX.jpg (with automatic flat-root + verified on-set CDN fallback)
 * so each article displays authentic, contextually relevant crew-at-work frames.
 */
const ARTICLE_BTS_POOLS: Record<ArticleCategory, TeamBtsPhoto[]> = {
  'Film & Editing': [
    {
      src: '/gallery/gallery-03.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/QYkT4f0OqA7rpeWUUHOvM6i4Bw8.png?width=2048&height=1365',
      caption: {
        vi: 'Hậu trường bấm máy & giám sát khung hình cùng ekip LUCASTEAM tại hiện trường',
        en: 'On-set framing and director monitor supervision with LUCASTEAM',
      },
    },
    {
      src: '/gallery/gallery-11.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/5VhCPJlZ3enUZv4U4GqgazoD7Y4.png?width=2048&height=1152',
      caption: {
        vi: 'Ekip dàn dựng bối cảnh và kiểm tra nhịp chuyển động máy cho TVC thương mại',
        en: 'Crew blocking camera movement and commercial pacing on location',
      },
    },
    {
      src: '/gallery/gallery-19.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/OBeWcKREmoZYkNfYC66SsqqHCI.jpg?width=3936&height=2624',
      caption: {
        vi: 'Khoảnh khắc đạo diễn & tổ quay phối hợp ghi hình phân đoạn cao trào',
        en: 'Director and camera unit coordinating a high-impact commercial sequence',
      },
    },
    {
      src: '/gallery/gallery-27.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/di68n8wf3oCZ2n2PGV6w1A071io.jpg?width=6000&height=4000',
      caption: {
        vi: 'Làm việc trực tiếp cùng khách hàng rà soát góc quay và nhịp dựng trên trường quay',
        en: 'Reviewing shots and narrative cadence live on set with the client',
      },
    },
    {
      src: '/gallery/gallery-34.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/iulpuZvHvoqu6HN6ahccxS4UU.jpg?width=6000&height=4000',
      caption: {
        vi: 'Ghi hình thực chiến — chuẩn bị từng chuyển động mượt cho khâu hậu kỳ dựng phim',
        en: 'Production capture engineered for seamless transitions in the edit suite',
      },
    },
  ],
  'Color & Camera': [
    {
      src: '/gallery/gallery-05.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/QYkT4f0OqA7rpeWUUHOvM6i4Bw8.png?width=2048&height=1365',
      caption: {
        vi: 'Set up thân máy Sony Cinema Line & kiểm tra dải tương phản trước giờ quay',
        en: 'Sony Cinema Line camera rig and exposure latitude check before roll',
      },
    },
    {
      src: '/gallery/gallery-14.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/POBPQ3nDWvhWsSWtsfaz6jYc.jpg?width=3936&height=2624',
      caption: {
        vi: 'Đo sáng trực tiếp trên màn hình monitor để giữ trọn chi tiết vùng sáng và da người',
        en: 'Live waveform and skin-tone exposure check on external field monitor',
      },
    },
    {
      src: '/gallery/gallery-22.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/tgcW23ufETx1mKbl8j635uXYRc.jpg?width=6000&height=4000',
      caption: {
        vi: 'Tổ máy quay cân chỉnh ống kính và cân bằng trắng đồng bộ giữa các máy',
        en: 'Camera unit matching lenses and color temperature across multi-cam rigs',
      },
    },
    {
      src: '/gallery/gallery-31.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/DGeSL4tXebj4jEvnGpYtcjdKeZI.jpg?width=3840&height=2160',
      caption: {
        vi: 'Hậu trường quay sản phẩm studio — kiểm soát chặt ánh sáng để tối ưu bước chỉnh màu',
        en: 'Studio product shoot with controlled lighting for clean color grading',
      },
    },
    {
      src: '/gallery/gallery-40.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/vzTE9TYW3ZigSdFqLzwe9Kqog.png?width=1958&height=1305',
      caption: {
        vi: 'Kiểm tra chất lượng file quay S-Log3 tại hiện trường trước khi chuyển sang bối cảnh mới',
        en: 'Verifying S-Log3 footage exposure and noise floor on location',
      },
    },
  ],
  'Event & Photo': [
    {
      src: '/gallery/gallery-08.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/WJdjgBjevznZPsPtQy4rbafGKs.jpg?width=978&height=1304',
      caption: {
        vi: 'Tác nghiệp sự kiện quy mô lớn — bám sát diễn biến sân khấu và hệ thống đèn LED',
        en: 'Live event production crew capturing stage lighting and crowd energy',
      },
    },
    {
      src: '/gallery/gallery-16.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/dn6ZeQ31lXVmGns0RfQnGsOTK5U.png?width=2048&height=1534',
      caption: {
        vi: 'Hậu trường ghi hình sân khấu trực tiếp với nhiều góc máy đồng bộ',
        en: 'Multi-camera live stage coverage under dynamic concert lighting',
      },
    },
    {
      src: '/gallery/gallery-25.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/obTiTEMIoNnTOgRwU2kP8b7g.png?width=2048&height=1363',
      caption: {
        vi: 'Ekip quay chụp thực chiến ngoài trời & sự kiện thương hiệu cùng anhemShoot',
        en: 'Outdoor brand activation coverage with the anhemShoot production unit',
      },
    },
    {
      src: '/gallery/gallery-36.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/XBI5C4JCuI5FgjxWXMaj1JRc.jpg?width=5472&height=3648',
      caption: {
        vi: 'Kiểm tra góc đèn sân khấu và màn hình LED trước giờ khai mạc chương trình',
        en: 'Pre-show stage lighting and LED wall camera test before doors open',
      },
    },
    {
      src: '/gallery/gallery-45.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/PRxb89eBNoJPuDov2ds2MnuiI.jpg?width=6000&height=4000',
      caption: {
        vi: 'Phối hợp ánh sáng hiện trường và khoảnh khắc khách mời trong tiệc sự kiện doanh nghiệp',
        en: 'Balancing ambient stage illumination during a corporate event shoot',
      },
    },
  ],
  'Short-Form': [
    {
      src: '/gallery/gallery-09.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/z6KlRByCxBKrSVVE94K915E4w.jpg?width=3936&height=2624',
      caption: {
        vi: 'Hậu trường quay nhanh chuỗi video ngắn 9:16 cho chiến dịch mạng xã hội',
        en: 'Agile vertical 9:16 production setup for a social campaign shoot',
      },
    },
    {
      src: '/gallery/gallery-18.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/6AV5inlyvZY1ZNLX4smZWraRsAM.jpg?width=3936&height=2624',
      caption: {
        vi: 'Thiết lập khung hình dọc gọn nhẹ, linh hoạt bắt khoảnh khắc tự nhiên trên trường quay',
        en: 'Compact handheld rig built for fast-paced vertical storytelling',
      },
    },
    {
      src: '/gallery/gallery-29.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/jKxTHJJnOdUrf832Glk2rclVQs.jpg?width=7360&height=4912',
      caption: {
        vi: 'Phối hợp đạo cụ, ánh sáng và góc máy cận để tạo điểm nhấn 3 giây đầu tiên',
        en: 'Dialing in close-up framing and lighting for an instant 3-second visual hook',
      },
    },
    {
      src: '/gallery/gallery-42.jpg',
      fallbackSrc: 'https://framerusercontent.com/images/BERrC7vs5NJGRYxqkN0blAFf64.png?width=2048&height=1152',
      caption: {
        vi: 'Ekip LUCASTEAM ghi hình thực tế các lát cắt nhịp nhanh cho Reels & TikTok',
        en: 'LUCASTEAM crew capturing kinetic B-roll cuts for Reels and TikTok',
      },
    },
  ],
}

function pickRandomBtsPhotos(category: ArticleCategory, count: number): TeamBtsPhoto[] {
  const pool = [...(ARTICLE_BTS_POOLS[category] ?? ARTICLE_BTS_POOLS['Film & Editing'])]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

interface ArticlesPageProps {
  activeSlug: string | null
  onSelectSlug: (slug: string | null) => void
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({ activeSlug, onSelectSlug }) => {
  const { lang } = usePreferences()
  const [filter, setFilter] = useState<'All' | ArticleCategory>('All')
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    setCopiedLink(false)
  }, [activeSlug])

  const filtered = useMemo(() => {
    if (filter === 'All') return ARTICLES
    return ARTICLES.filter((a) => a.category === filter)
  }, [filter])

  const activeArticle: ArticleItem | null = useMemo(
    () => (activeSlug ? ARTICLES.find((a) => a.slug === activeSlug) ?? null : null),
    [activeSlug]
  )

  // Randomize 2 contextually relevant team BTS photos whenever the user opens an article
  const articleBtsPhotos = useMemo(() => {
    if (!activeArticle) return []
    return pickRandomBtsPhotos(activeArticle.category, 2)
  }, [activeArticle])

  const openArticle = (slug: string) => {
    onSelectSlug(slug)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopyArticleLink = async () => {
    await copyToClipboard(window.location.href)
    setCopiedLink(true)
    window.setTimeout(() => setCopiedLink(false), 3000)
  }

  // Reader View
  if (activeArticle) {
    const idx = ARTICLES.findIndex((a) => a.slug === activeArticle.slug)
    const prev = ARTICLES[(idx - 1 + ARTICLES.length) % ARTICLES.length]
    const next = ARTICLES[(idx + 1) % ARTICLES.length]

    return (
      <article className="pt-[110px] md:pt-[144px] pb-24 px-5 md:px-10 max-w-[960px] mx-auto">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onSelectSlug(null)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'vi' ? 'TẤT CẢ BÀI VIẾT' : 'ALL ARTICLES'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyArticleLink}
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
                  ? 'ĐÃ SAO CHÉP'
                  : 'LINK COPIED'
                : lang === 'vi'
                ? 'SAO CHÉP LIÊN KẾT'
                : 'COPY LINK'}
            </span>
          </button>
        </div>

        <motion.div
          key={activeArticle.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_CINEMA }}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono-label text-[10px] uppercase tracking-[0.2em] mb-4">
            <span className="text-[#E34510] font-bold">
              {getLocalizedArticleCategory(activeArticle.category, lang)}
            </span>
            <span className="text-[#666666]">/</span>
            <span className="text-[#BDBDBD]">{activeArticle.readTime}</span>
            <span className="text-[#666666]">/</span>
            <span className="text-[#666666]">{activeArticle.date}</span>
          </div>

          <h1 className="text-[32px] sm:text-[42px] md:text-[52px] font-bold leading-[1.08] tracking-[-0.02em] text-[#F3F4F6] mb-6">
            {activeArticle.title[lang]}
          </h1>

          <p className="text-[17px] md:text-[19px] leading-relaxed text-[#BDBDBD] mb-8">
            {activeArticle.summary[lang]}
          </p>

          {/* Bespoke Editorial Cinema Poster Cover */}
          <div className="w-full aspect-[16/9] bg-[#050505] border border-[#313131] overflow-hidden mb-10">
            <ArticleCoverArtwork article={activeArticle} index={idx} lang={lang} variant="hero" />
          </div>

          {/* Key Takeaways Box */}
          <div className="bg-[#050505] border border-[#313131] p-6 mb-10">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#E34510] mb-3">
              {lang === 'vi' ? 'ĐIỂM TRỌNG TÂM' : 'KEY TAKEAWAYS'}
            </p>
            <ul className="space-y-2.5 text-[14px] md:text-[15px] leading-relaxed text-[#F3F4F6]">
              {activeArticle.takeaways[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="text-[#E34510] font-bold mt-0.5">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Structured Long-Form Sections + Interleaved Contextual Team BTS Photos */}
          <div className="space-y-10 mb-12">
            {activeArticle.sections.map((sec, secIdx) => {
              const btsToInsert =
                secIdx === 1
                  ? articleBtsPhotos[0]
                  : secIdx === 3
                  ? articleBtsPhotos[1]
                  : undefined

              return (
                <React.Fragment key={sec.heading.en}>
                  <section className="space-y-4">
                    <h2 className="text-[22px] md:text-[26px] font-bold leading-snug text-[#F3F4F6]">
                      {sec.heading[lang]}
                    </h2>
                    <div className="space-y-4">
                      {sec.paragraphs[lang].map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-[15px] md:text-[16.5px] leading-[1.8] text-[#BDBDBD]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                    {sec.bullets && sec.bullets[lang].length > 0 && (
                      <ul className="pt-1 space-y-2.5 text-[14.5px] md:text-[15.5px] leading-[1.7] text-[#F3F4F6]/90">
                        {sec.bullets[lang].map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="inline-block w-1.5 h-1.5 bg-[#E34510] mt-[10px] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {sec.tip && (
                      <div className="mt-4 bg-[#050505] border border-[#313131] px-5 py-4">
                        <p className="font-mono-label text-[9px] uppercase tracking-[0.22em] text-[#E34510] mb-1.5">
                          {lang === 'vi' ? 'GHI CHÚ HIỆN TRƯỜNG' : 'FIELD NOTE'}
                        </p>
                        <p className="text-[14px] md:text-[15px] leading-[1.7] text-[#F3F4F6]/90">
                          {sec.tip[lang]}
                        </p>
                      </div>
                    )}
                  </section>

                  {btsToInsert && (
                    <figure className="my-8 border border-[#313131] bg-[#050505] overflow-hidden">
                      <div className="w-full aspect-[16/9] bg-black overflow-hidden">
                        <img
                          src={btsToInsert.src}
                          alt={btsToInsert.caption[lang]}
                          loading="lazy"
                          onError={(e) =>
                            handleMediaErrorWithFlatFallback(e, (img) => {
                              if (img.dataset.btsFinalFallback === '1') return
                              img.dataset.btsFinalFallback = '1'
                              img.src = btsToInsert.fallbackSrc
                            })
                          }
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="px-4 py-3 border-t border-[#313131] flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] tracking-[0.14em] text-[#BDBDBD]">
                        <span>{btsToInsert.caption[lang]}</span>
                        <span className="text-[#E34510] uppercase shrink-0">
                          {lang === 'vi' ? 'HẬU TRƯỜNG · LUCASTEAM' : 'ON SET · LUCASTEAM'}
                        </span>
                      </figcaption>
                    </figure>
                  )}
                </React.Fragment>
              )
            })}
          </div>

          <div className="border-t border-[#313131] pt-6 mb-12 flex flex-wrap items-center justify-between gap-4 font-mono-label text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#666666]">
              {lang === 'vi' ? 'NGUỒN THAM KHẢO:' : 'REFERENCE:'} {activeArticle.source}
            </span>
            <a
              href={activeArticle.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E34510] hover:text-[#F3F4F6] transition-colors"
            >
              <span>{lang === 'vi' ? 'ĐỌC NGUỒN GỐC' : 'VISIT SOURCE'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Prev / Next Navigation */}
          <div className="border-t border-[#313131] pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => openArticle(prev.slug)}
              className="group text-left cursor-pointer"
            >
              <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#666666] inline-flex items-center gap-1.5 mb-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                {lang === 'vi' ? 'BÀI TRƯỚC' : 'PREVIOUS'}
              </span>
              <p className="text-[15px] md:text-[17px] font-bold text-[#F3F4F6] group-hover:text-[#E34510] transition-colors">
                {prev.title[lang]}
              </p>
            </button>
            <button
              type="button"
              onClick={() => openArticle(next.slug)}
              className="group text-left sm:text-right cursor-pointer"
            >
              <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#666666] inline-flex items-center gap-1.5 mb-1">
                {lang === 'vi' ? 'BÀI TIẾP THEO' : 'NEXT'}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <p className="text-[15px] md:text-[17px] font-bold text-[#F3F4F6] group-hover:text-[#E34510] transition-colors">
                {next.title[lang]}
              </p>
            </button>
          </div>
        </motion.div>
      </article>
    )
  }

  // Listing View
  return (
    <div className="pt-[98px] md:pt-[144px] pb-20 md:pb-24 px-3.5 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_CINEMA }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 border-b border-[#313131] pb-6 sm:pb-10 mb-6 sm:mb-8"
      >
        <div>
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3">
            [ {lang === 'vi' ? 'SỔ TAY NGHỀ · GHI CHÚ SẢN XUẤT' : 'RESEARCH · FIELD NOTES'} ]
          </p>
          <h1 className="text-[36px] sm:text-[62px] md:text-[78px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#E34510]">{lang === 'vi' ? 'BÀI VIẾT' : 'FIELD'}</span>{' '}
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'CHUYÊN MÔN' : 'ARTICLES'}</span>
          </h1>
        </div>
        <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#BDBDBD] max-w-sm md:text-right">
          {lang === 'vi'
            ? 'Tổng hợp ngắn gọn kinh nghiệm quay dựng, ánh sáng, chỉnh màu và tổ chức sản xuất sự kiện.'
            : 'Concise curated notes on filmmaking, grading, event lighting, and short-form storytelling.'}
        </p>
      </motion.div>

      {/* Filter Bar — Single-row scrollable on mobile */}
      <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar items-center gap-x-5 sm:gap-x-6 gap-y-2 mb-6 sm:mb-10 pb-3.5 sm:pb-4 border-b border-[#313131]">
        {(['All', ...ARTICLE_CATEGORIES] as const).map((cat) => {
          const count =
            cat === 'All' ? ARTICLES.length : ARTICLES.filter((a) => a.category === cat).length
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
              <span>{getLocalizedArticleCategory(cat, lang)}</span>
              <sup
                className={`ml-1 text-[9px] tabular-nums ${
                  active ? 'text-[#E34510]' : 'text-[#444444]'
                }`}
              >
                {String(count).padStart(2, '0')}
              </sup>
              {active && (
                <motion.span
                  layoutId="articleFilterUnderline"
                  className="block absolute -bottom-[15px] sm:-bottom-[17px] left-0 right-0 h-[1px] bg-[#E34510]"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* 2-Column Editorial Articles Grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-6 md:gap-10">
        {filtered.map((article, idx) => {
          const originalIdx = ARTICLES.findIndex((a) => a.slug === article.slug)
          return (
            <motion.button
              key={article.slug}
              type="button"
              data-cursor="READ"
              onClick={() => openArticle(article.slug)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.06, ease: EASE_CINEMA }}
              className="group text-left flex flex-col bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors overflow-hidden cursor-pointer"
            >
              <div className="relative w-full aspect-[16/9] bg-[#070707] overflow-hidden border-b border-[#313131]">
                <ArticleCoverArtwork
                  article={article}
                  index={originalIdx >= 0 ? originalIdx : idx}
                  lang={lang}
                  variant="card"
                />
              </div>

              <div className="p-3 sm:p-6 flex flex-col flex-1 gap-2 sm:gap-3">
                <div className="flex flex-wrap items-center justify-between gap-1 font-mono-label text-[8px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#666666]">
                  <span className="truncate">{article.source}</span>
                  <span className="shrink-0">
                    {article.sections.length} {lang === 'vi' ? 'PHẦN' : 'SEC'} · {article.readTime}
                  </span>
                </div>

                <h2 className="text-[13px] sm:text-[20px] md:text-[22px] font-bold leading-[1.25] text-[#F3F4F6] group-hover:text-[#E34510] transition-colors line-clamp-3">
                  {article.title[lang]}
                </h2>

                <p className="text-[11px] sm:text-[14px] leading-relaxed text-[#BDBDBD] flex-1 line-clamp-3 sm:line-clamp-none">
                  {article.summary[lang]}
                </p>

                <div className="pt-1 sm:pt-2 inline-flex items-center gap-1.5 sm:gap-2 font-mono-label text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#E34510]">
                  <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">{lang === 'vi' ? 'ĐỌC CHI TIẾT' : 'READ'}</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

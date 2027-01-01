import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Link2 } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { ARTICLE_CATEGORIES, ARTICLES, type ArticleCategory, type ArticleItem } from '../data/articles'
import { copyToClipboard } from '../utils/clipboard'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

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
                  ? 'ĐÃ COPY LINK'
                  : 'LINK COPIED'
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
            <span className="text-[#E34510] font-bold">{activeArticle.category}</span>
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

          <div className="w-full aspect-[16/9] bg-[#050505] border border-[#313131] overflow-hidden mb-10">
            <img
              key={activeArticle.slug}
              src={activeArticle.cover}
              alt={activeArticle.title[lang]}
              onError={(e) => handleMediaErrorWithFlatFallback(e)}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="bg-[#050505] border border-[#313131] border-l-2 border-l-[#E34510] p-6 mb-10">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#E34510] mb-3">
              {lang === 'vi' ? 'TÓM TẮT NHANH (KEY TAKEAWAYS)' : 'KEY TAKEAWAYS'}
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

          {/* Structured Long-Form Sections */}
          <div className="space-y-10 mb-12">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading.en} className="space-y-4">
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
                  <div className="mt-4 bg-[#050505] border border-[#313131] border-l-2 border-l-[#E34510] px-5 py-4">
                    <p className="font-mono-label text-[9px] uppercase tracking-[0.22em] text-[#E34510] mb-1.5">
                      {lang === 'vi' ? 'GHI CHÚ HIỆN TRƯỜNG · FIELD NOTE' : 'FIELD NOTE'}
                    </p>
                    <p className="text-[14px] md:text-[15px] leading-[1.7] text-[#F3F4F6]/90">
                      {sec.tip[lang]}
                    </p>
                  </div>
                )}
              </section>
            ))}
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
            [ {lang === 'vi' ? 'NGHIÊN CỨU · GHI CHÚ NGHỀ' : 'RESEARCH · FIELD NOTES'} ]
          </p>
          <h1 className="text-[36px] sm:text-[62px] md:text-[78px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#E34510]">{lang === 'vi' ? 'BÀI VIẾT' : 'FIELD'}</span>{' '}
            <span className="text-[#F3F4F6]">ARTICLES</span>
          </h1>
        </div>
        <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#BDBDBD] max-w-sm md:text-right">
          {lang === 'vi'
            ? 'Tổng hợp & Việt hóa ngắn gọn kiến thức quay dựng, ánh sáng, màu sắc & sự kiện.'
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
        {filtered.map((article, idx) => (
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
            <div className="relative w-full aspect-[16/9] bg-black overflow-hidden">
              <img
                src={article.cover}
                alt={article.title[lang]}
                loading="lazy"
                onError={(e) => handleMediaErrorWithFlatFallback(e)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
              />
              <span className="absolute top-2 left-2 sm:top-3 sm:left-3 font-mono-label text-[7.5px] sm:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.18em] px-1.5 py-0.5 sm:px-2 sm:py-1 bg-black/80 border border-[#E34510]/80 text-[#FFFFFF]">
                {article.category}
              </span>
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
                <span className="truncate">{lang === 'vi' ? 'ĐỌC BÀI' : 'READ'}</span>
                <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

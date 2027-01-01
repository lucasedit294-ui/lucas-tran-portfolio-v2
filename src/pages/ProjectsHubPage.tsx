import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Camera, Film } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { PHOTO_ALBUMS } from '../data/photos'
import { SELECTED_WORKS } from '../data/projects'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface ProjectsHubPageProps {
  onGoVideo: () => void
  onGoPhoto: () => void
}

/**
 * Unified Projects Gateway (DỰ ÁN / PROJECTS):
 * Side-by-side 2-column split opening Video Production vs Photography.
 */
export const ProjectsHubPage: React.FC<ProjectsHubPageProps> = ({ onGoVideo, onGoPhoto }) => {
  const { lang } = usePreferences()

  const cards = [
    {
      id: 'video',
      num: '01',
      eyebrow: lang === 'vi' ? 'VIDEO & FILM' : 'VIDEO & FILM',
      title: lang === 'vi' ? 'SẢN XUẤT VIDEO' : 'VIDEO PRODUCTION',
      subtitle: 'TVC · Live Performance · Event Recap · Short Clip · Livestream',
      badge:
        lang === 'vi'
          ? `${SELECTED_WORKS.length} DỰ ÁN & ALBUM`
          : `${SELECTED_WORKS.length} ALBUMS & PROJECTS`,
      cta: lang === 'vi' ? 'XEM HẠNG MỤC VIDEO' : 'EXPLORE VIDEO',
      image: '/hub-video.jpg',
      icon: Film,
      onClick: onGoVideo,
    },
    {
      id: 'photo',
      num: '02',
      eyebrow: 'LUCAS STUDIO',
      title: lang === 'vi' ? 'CHỤP ẢNH' : 'PHOTOGRAPHY',
      subtitle: 'Branding · Editorial · Digital · Art Direction · Food & Beverage',
      badge:
        lang === 'vi'
          ? `${PHOTO_ALBUMS.length} ALBUM ẢNH`
          : `${PHOTO_ALBUMS.length} PHOTO ALBUMS`,
      cta: lang === 'vi' ? 'XEM HẠNG MỤC ẢNH' : 'EXPLORE PHOTO',
      image: '/hub-photo.jpg',
      icon: Camera,
      onClick: onGoPhoto,
    },
  ]

  return (
    <div className="pt-[98px] md:pt-[144px] pb-20 md:pb-24 px-3.5 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_CINEMA }}
        className="mb-6 sm:mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 border-b border-[#313131] pb-5 sm:pb-8"
      >
        <div>
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3">
            [ {lang === 'vi' ? 'CHỌN HẠNG MỤC' : 'SELECT DISCIPLINE'} ]
          </p>
          <h1 className="text-[36px] sm:text-[64px] md:text-[80px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="text-[#E34510]">{lang === 'vi' ? 'KHO' : 'PROJECTS'}</span>{' '}
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'DỰ ÁN' : 'ARCHIVE'}</span>
          </h1>
        </div>
        <p className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#BDBDBD] max-w-sm md:text-right">
          {lang === 'vi'
            ? 'Chọn Sản xuất Video hoặc Chụp ảnh để khám phá chi tiết từng hạng mục.'
            : 'Choose Video Production or Photography to explore each archive.'}
        </p>
      </motion.div>

      {/* 2-Column Side-by-Side Split Gateway */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.button
              key={card.id}
              type="button"
              data-cursor="OPEN"
              onClick={card.onClick}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_CINEMA }}
              className="group relative w-full aspect-[3/4.3] sm:aspect-[4/4.4] max-h-[72vh] bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E34510]"
            >
              {/* Full-bleed background photo */}
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark gradient scrim ensuring crisp white text in both Dark & Light modes */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/25 group-hover:via-black/45 transition-colors duration-500" />

              {/* Top row: number + count badge */}
              <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-5 sm:left-5 sm:right-5 flex items-center justify-between gap-1.5 sm:gap-3">
                <span className="font-mono-label text-[8px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#E34510] bg-black/65 backdrop-blur-sm px-1.5 py-0.5 sm:px-2.5 sm:py-1 border border-[#E34510]/60 truncate">
                  {card.num} / {card.eyebrow}
                </span>
                <span className="hidden sm:inline-block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#FFFFFF] bg-black/65 backdrop-blur-sm px-2.5 py-1 border border-white/25 shrink-0">
                  {card.badge}
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 md:p-8 flex flex-col gap-1.5 sm:gap-3">
                <div className="inline-flex items-center gap-2 text-[#E34510]">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h2
                  className="text-[17px] sm:text-[34px] md:text-[42px] lg:text-[50px] font-bold uppercase leading-[0.98] sm:leading-[0.95] tracking-[-0.02em] sm:tracking-[-0.03em]"
                  style={{ color: '#FFFFFF' }}
                >
                  {card.title}
                </h2>
                <p
                  className="hidden sm:block font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: '#D4D4D4' }}
                >
                  {card.subtitle}
                </p>
                <span className="sm:hidden font-mono-label text-[8px] uppercase tracking-[0.12em] text-[#D4D4D4]">
                  {card.badge}
                </span>
                <div className="mt-1 sm:mt-2 inline-flex items-center gap-1 sm:gap-2 font-mono-label text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#E34510] group-hover:translate-x-1 transition-transform duration-300">
                  <span className="truncate">{card.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

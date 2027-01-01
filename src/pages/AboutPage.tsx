import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { DotExpertiseIcon } from '../components/DotIcons'
import { usePreferences } from '../context/PreferencesContext'
import { EXPERTISE_LIST, GEAR_LIST, SITE_INFO } from '../data/site'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

/** 10 verified landscape BTS photos (same horizontal ratio -> zero layout shift) */
const BTS_SLIDESHOW_PHOTOS = [
  '/gallery/gallery-01.jpg',
  '/gallery/gallery-04.jpg',
  '/gallery/gallery-05.jpg',
  '/gallery/gallery-10.jpg',
  '/gallery/gallery-12.jpg',
  '/gallery/gallery-13.jpg',
  '/gallery/gallery-15.jpg',
  '/gallery/gallery-16.jpg',
  '/gallery/gallery-18.jpg',
  '/gallery/gallery-23.jpg',
]

const EXPERTISE_EN = [
  {
    id: 'video',
    title: 'Video Production',
    tag: 'TVC, SOCIAL, MV, LIVE',
    description:
      'Dynamic storytelling through sharp pacing, motion graphics, and cinematic color grading for TVCs, TikTok, Reels, and YouTube.',
  },
  {
    id: 'graphic',
    title: 'Graphic Design',
    tag: '2D DESIGN & KEY VISUAL',
    description:
      'Building cohesive key visuals, visual identities, and campaign assets aligned with your video direction.',
  },
  {
    id: 'strategy',
    title: 'Content Strategy',
    tag: 'TARGETED CAMPAIGNS',
    description:
      'Data-informed content structures crafted to optimize hooks, viewer retention, and organic reach.',
  },
  {
    id: 'photo',
    title: 'Photography & Post',
    tag: 'SHOOTING, RETOUCH, GRADING',
    description:
      'Capturing authentic emotion and crisp detail with Sony cinema & alpha systems, commercial retouching, and look development.',
  },
]

const CountUp: React.FC<{ target: number; suffix?: string; duration?: number }> = ({
  target,
  suffix = '+',
  duration = 1400,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const startTime = performance.now()
    let rafId = 0
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(eased * target))
      if (progress < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, target, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  )
}

interface AboutPageProps {
  onGoContact: () => void
  onGoWorks: () => void
}

export const AboutPage: React.FC<AboutPageProps> = ({ onGoContact, onGoWorks }) => {
  const { lang } = usePreferences()
  const expertise = lang === 'vi' ? EXPERTISE_LIST : EXPERTISE_EN
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % BTS_SLIDESHOW_PHOTOS.length)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="pt-[98px] md:pt-[148px] pb-20 md:pb-24 px-3.5 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_CINEMA }}
        className="border-b border-[#313131] pb-6 sm:pb-10 mb-8 sm:mb-14"
      >
        <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3">
          [ {lang === 'vi' ? 'GIỚI THIỆU' : 'ABOUT'} · {SITE_INFO.location} ]
        </p>
        <h1 className="text-[36px] sm:text-[64px] md:text-[82px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
          <span className="text-[#E34510]">{lang === 'vi' ? 'VỀ' : 'ABOUT'}</span>{' '}
          <span className="text-[#F3F4F6]">LUCAS TRAN</span>
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start mb-14 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_CINEMA }}
          className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-4"
        >
          {/* Main Portrait */}
          <div className="relative bg-[#050505] border border-[#313131] overflow-hidden">
            <img
              src={SITE_INFO.portraitHero}
              alt="Lucas Tran Portrait"
              className="w-full aspect-square object-cover grayscale contrast-[1.08]"
            />
          </div>

          {/* 10-Photo B&W Crossfade Working Slideshow */}
          <div className="relative aspect-square lg:aspect-[16/10] bg-[#050505] border border-[#313131] overflow-hidden">
            {BTS_SLIDESHOW_PHOTOS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Lucas Tran BTS ${i + 1}`}
                loading="lazy"
                onError={(e) => handleMediaErrorWithFlatFallback(e)}
                className={`absolute inset-0 w-full h-full object-cover grayscale contrast-[1.1] transition-opacity duration-[1200ms] ease-in-out ${
                  i === slideIdx ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-100'
                }`}
                style={{ transitionProperty: 'opacity, transform' }}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-2 left-2.5 right-2.5 sm:bottom-2.5 sm:left-3 sm:right-3 flex items-center justify-between font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-white/90 pointer-events-none">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E34510] animate-pulse" />
                {lang === 'vi' ? 'HIỆN TRƯỜNG' : 'ON SET'}
              </span>
              <span className="tabular-nums">
                {String(slideIdx + 1).padStart(2, '0')} / {BTS_SLIDESHOW_PHOTOS.length}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_CINEMA }}
          className="lg:col-span-7 flex flex-col gap-7"
        >
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#E34510] mb-3">
              {SITE_INFO.role}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-[#F3F4F6]">
              No position. Just working.
            </h2>
          </div>

          <blockquote className="relative border-l-2 border-[#E34510] pl-4 sm:pl-6 py-1">
            <p className="text-[18px] sm:text-[20px] md:text-[22px] font-medium italic leading-[1.55] text-[#F3F4F6]">
              <span className="text-[#E34510] font-bold not-italic mr-1 text-[1.15em] leading-none">“</span>
              {lang === 'vi'
                ? SITE_INFO.introQuoteVi
                : 'I have always been drawn to the idea of layered realities. Audiences can instantly tell when footage carries real human breath versus a lifeless stack of pixels.'}
              <span className="text-[#E34510] font-bold not-italic ml-1 text-[1.15em] leading-none">”</span>
            </p>
            <footer className="mt-2.5 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              — LUCAS TRAN
            </footer>
          </blockquote>

          <p className="text-[15px] md:text-[17px] leading-[1.7] text-[#BDBDBD]">
            {lang === 'vi'
              ? SITE_INFO.introBioVi
              : 'Over 4 years hands-on in Saigon producing TVCs, Viral Videos, Short-form Content, Live Performances and Commercial Photography — partnering with brands and creative teams from concept to final frame.'}
          </p>

          <blockquote className="border-l-2 border-[#E34510] pl-5 py-1 text-[15px] italic text-[#BDBDBD]">
            “Now you&apos;re looking for the secret. But you won&apos;t find it because of course,
            you&apos;re not really looking. Good product feels effortless. That effortlessness is
            engineered.”
          </blockquote>

          {/* Rolling Animated Stats */}
          <div className="grid grid-cols-3 gap-4 border-t border-b border-[#313131] py-6 mt-2">
            <div>
              <p className="text-[30px] md:text-[42px] font-bold text-[#E34510] leading-none">
                <CountUp target={4} duration={1100} />
              </p>
              <p className="font-mono-label text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-[#666666] mt-2">
                {lang === 'vi' ? 'NĂM KINH NGHIỆM' : 'YEARS EXP'}
              </p>
            </div>
            <div>
              <p className="text-[30px] md:text-[42px] font-bold text-[#F3F4F6] leading-none">
                <CountUp target={500} duration={1600} />
              </p>
              <p className="font-mono-label text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-[#666666] mt-2">
                {lang === 'vi' ? 'DỰ ÁN' : 'PROJECTS'}
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <p className="text-[20px] sm:text-[24px] md:text-[30px] font-bold text-[#F3F4F6] leading-tight">
                Sony Camera
              </p>
              <p className="font-mono-label text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-[#666666] mt-2">
                {lang === 'vi' ? 'HỆ THỐNG QUAY 4K' : '4K PIPELINE'}
              </p>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onGoContact}
              className="inline-flex items-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-6 py-3 font-mono-label text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              <span>{lang === 'vi' ? 'HỢP TÁC CÙNG TÔI' : 'WORK WITH ME'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onGoWorks}
              className="inline-flex items-center gap-2 border border-[#313131] hover:border-[#F3F4F6] text-[#F3F4F6] px-6 py-3 font-mono-label text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              <span>{lang === 'vi' ? 'XEM DỰ ÁN' : 'VIEW PROJECTS'}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* 01–04 Expertise Cards with Dot-Matrix Hover Icons */}
      <section id="about-expertise" className="mb-20 pt-10 border-t border-[#313131]">
        <div className="mb-10">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510] mb-2">
            {lang === 'vi' ? 'NĂNG LỰC CỐT LÕI' : 'CAPABILITIES'}
          </p>
          <h2 className="text-[32px] md:text-[48px] font-bold uppercase leading-none tracking-[-0.02em]">
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'LĨNH VỰC' : 'CORE'}</span>{' '}
            <span className="text-[#E34510]">{lang === 'vi' ? 'CHUYÊN MÔN' : 'EXPERTISE'}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
          {expertise.map((item, idx) => (
            <div
              key={item.id}
              className="group bg-[#050505] border border-[#313131] hover:border-[#E34510] transition-colors p-3.5 sm:p-6 md:p-8 flex flex-col gap-2.5 sm:gap-4"
            >
              <div className="flex items-start justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <span className="font-mono-label text-[9.5px] sm:text-[11px] text-[#E34510] block mb-0.5 sm:mb-1">
                    0{idx + 1}
                  </span>
                  <h3 className="text-[13.5px] sm:text-[20px] md:text-[24px] font-bold uppercase leading-tight text-[#F3F4F6] group-hover:text-[#E34510] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-mono-label text-[8px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#666666] mt-1">
                    {item.tag}
                  </p>
                </div>
                <DotExpertiseIcon
                  id={item.id}
                  className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 shrink-0"
                />
              </div>
              <p className="text-[11.5px] sm:text-[14px] md:text-[15px] leading-relaxed text-[#BDBDBD]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about-gear" className="pt-10 border-t border-[#313131]">
        <div className="mb-8">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510] mb-2">
            {lang === 'vi' ? 'MÁY QUAY & HỆ THỐNG HẬU KỲ' : 'WORKSTATION & EQUIPMENT'}
          </p>
          <h2 className="text-[32px] md:text-[48px] font-bold uppercase leading-none tracking-[-0.02em]">
            <span className="text-[#F3F4F6]">{lang === 'vi' ? 'THIẾT BỊ' : 'GEAR'}</span>{' '}
            <span className="text-[#E34510]">{lang === 'vi' ? '& CÔNG CỤ' : '& WORKFLOW'}</span>
          </h2>
        </div>

        <div className="border-t border-[#313131] divide-y divide-[#313131]">
          {GEAR_LIST.map((g, idx) => (
            <div
              key={g.label}
              className="py-3.5 sm:py-5 grid grid-cols-12 gap-2 md:gap-4 items-baseline hover:bg-white/[0.02] px-1.5 sm:px-2 transition-colors"
            >
              <div className="col-span-4 md:col-span-3 font-mono-label text-[9.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#666666]">
                <span className="text-[#E34510] mr-1.5 sm:mr-2">0{idx + 1}</span>
                {g.label}
              </div>
              <div className="col-span-8 md:col-span-6 text-[13.5px] sm:text-[15px] md:text-[16px] font-bold text-[#F3F4F6]">
                {g.item}
                <span className="block md:hidden text-[11.5px] font-normal text-[#BDBDBD] mt-0.5">
                  {g.note}
                </span>
              </div>
              <div className="hidden md:block md:col-span-3 text-[13px] text-[#BDBDBD] md:text-right">
                {g.note}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

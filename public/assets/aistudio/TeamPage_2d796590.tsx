import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePreferences } from '../context/PreferencesContext'
import { DotPinIcon } from '../components/DotIcons'
import { TEAM_MEMBERS } from '../data/team'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

/** Curated crew-in-action B&W crossfade slideshow (new team shot first + verified landscape BTS) */
const CREW_BTS_SLIDES: { src: string; pos?: string }[] = [
  { src: '/gallery/gallery-49.jpg', pos: '50% 26%' },
  { src: '/gallery/gallery-01.jpg' },
  { src: '/gallery/gallery-04.jpg' },
  { src: '/gallery/gallery-05.jpg' },
  { src: '/gallery/gallery-10.jpg' },
  { src: '/gallery/gallery-12.jpg' },
  { src: '/gallery/gallery-15.jpg' },
  { src: '/gallery/gallery-18.jpg' },
  { src: '/gallery/gallery-23.jpg' },
]

/**
 * Brand wordmark rendered from high-res HeadingNow 27 Extrabold Italic transparent PNGs
 * (`public/anhemshoot-logo-dark.png` & `public/anhemshoot-logo-light.png`).
 */
const AnhemShootWordmark: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => (
  <img
    src={theme === 'light' ? '/anhemshoot-logo-light.png' : '/anhemshoot-logo-dark.png'}
    alt="anhemShoot"
    draggable={false}
    className="h-[68px] sm:h-[96px] md:h-[116px] lg:h-[132px] w-auto max-w-full object-contain select-none"
  />
)

/**
 * LUCASTEAM / anhemShoot Page — Zorba Director Profile Layout:
 * Oversized `anhemShoot` wordmark + clean Spotlight Profile (NO showreel, NO highlight projects)
 * + full 9-member crew selector grid below.
 */
export const TeamPage: React.FC = () => {
  const { lang, theme } = usePreferences()
  const [activeId, setActiveId] = useState(TEAM_MEMBERS[0].id)
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CREW_BTS_SLIDES.length)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [])

  const activeIdx = Math.max(
    0,
    TEAM_MEMBERS.findIndex((m) => m.id === activeId)
  )
  const active = TEAM_MEMBERS[activeIdx]

  const selectMember = (id: string) => {
    setActiveId(id)
    document.getElementById('crew-spotlight')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="pt-[104px] md:pt-[140px] pb-24 px-4 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      {/* Side-by-Side Hero: Logo + Caption (Left) | Christopher Nolan Quote (Right) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_CINEMA }}
        className="mb-14 md:mb-20 border-b border-[#313131] pb-10 md:pb-14 flex flex-col gap-7"
      >
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#666666]">
            [ LUCASTEAM · {lang === 'vi' ? 'ANH EM SẢN XUẤT SAIGON' : 'SAIGON PRODUCTION CREW'} ]
          </p>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#E34510] font-bold tabular-nums">
            {String(TEAM_MEMBERS.length).padStart(2, '0')} {lang === 'vi' ? 'THÀNH VIÊN' : 'MEMBERS'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-10 items-center">
          {/* Left: anhemShoot Logo + Small Caption */}
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <div className="overflow-x-clip">
              <AnhemShootWordmark theme={theme} />
            </div>
            <p className="font-mono-label text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#BDBDBD] max-w-lg leading-[1.7]">
              {lang === 'vi'
                ? 'Tập hợp những anh em máu lửa phía sau ống kính — đủ bộ Director, DOP, Gaffer, Editor, Photographer, Livestream, Designer & Web.'
                : 'The crew behind every frame — Directors, DOPs, Gaffer, Editors, Photographers, Livestream, Design & Web.'}
            </p>
          </div>

          {/* Right: Christopher Nolan Quote */}
          <blockquote className="md:col-span-6 md:border-l md:border-[#313131] md:pl-8 lg:pl-10 flex flex-col items-start">
            <span
              aria-hidden="true"
              className="block text-[34px] leading-none text-[#E34510] font-serif select-none mb-2"
            >
              “
            </span>
            <p className="text-[15px] sm:text-[16.5px] md:text-[17.5px] italic leading-[1.78] text-[#F3F4F6]/90 tracking-[-0.005em]">
              {lang === 'vi'
                ? 'Điện ảnh không phải là câu chuyện của một cá nhân duy nhất. Mọi thước phim bạn thấy trên màn ảnh đều là kết tinh của hàng trăm con người âm thầm đặt niềm tin, mồ hôi và cái tôi nghệ thuật vào chung một khung hình. Khi đúng những anh em cùng chung tần số bước vào phim trường, thứ khó tin nhất cũng sẽ trở thành sự thật trên màn chiếu.'
                : 'Every film is the result of hundreds of people quietly putting their trust, sweat, and craft into the same frame. Cinema has never been a solitary pursuit — it is an orchestra where every lens, every light, and every cut matters. When the right crew steps onto the same set chasing the same truth, even the impossible becomes something you can project on a screen.'}
            </p>
            <footer className="mt-4 font-mono-label text-[10.5px] uppercase tracking-[0.24em] text-[#E34510] font-bold">
              — CHRISTOPHER NOLAN
            </footer>
          </blockquote>
        </div>
      </motion.div>

      {/* Zorba-Style Asymmetric Spotlight Profile (No Showreel, No Highlight Works) */}
      <div id="crew-spotlight" className="scroll-mt-28">
        <AnimatePresence mode="wait">
          <motion.section
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: EASE_CINEMA }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24"
          >
            {/* Left: Portrait */}
            <div className="md:col-span-5">
              <div className="w-full max-w-[440px] aspect-[3/4] bg-[#050505] border border-[#313131] rounded-[6px] overflow-hidden">
                <img
                  src={active.photo}
                  alt={`${active.firstName} ${active.lastName}`}
                  style={{ objectPosition: active.photoPos ?? '50% 15%' }}
                  className="w-full h-full object-cover grayscale-[18%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>

            {/* Right: Giant 2-Line Name + Pro Role + Fun Bio */}
            <div className="md:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.2em] text-[#E34510]">
                  {String(activeIdx + 1).padStart(2, '0')} / {active.role[lang]}
                </span>
                {active.nickname && (
                  <span className="font-mono-label text-[9.5px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 border border-[#E34510]/60 text-[#F3F4F6]">
                    {active.nickname}
                  </span>
                )}
              </div>

              <h1 className="text-[48px] sm:text-[68px] lg:text-[86px] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
                <span className="block text-[#E34510]">{active.firstName}</span>
                <span className="block text-[#F3F4F6]">{active.lastName}</span>
              </h1>

              <div className="w-14 h-[2px] bg-[#E34510] my-1" aria-hidden="true" />

              {/* Separated Dot-Style Origin Pill */}
              <div className="inline-flex items-center gap-2.5 self-start px-3 py-1.5 border border-[#313131] bg-[#050505]">
                <DotPinIcon className="w-4 h-4 shrink-0" />
                <span className="font-mono-label text-[9.5px] uppercase tracking-[0.18em] text-[#666666]">
                  {lang === 'vi' ? 'XUẤT THÂN' : 'ORIGIN'}
                </span>
                <span className="w-[1px] h-3 bg-[#313131]" aria-hidden="true" />
                <span className="font-mono-label text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F3F4F6]">
                  {active.origin[lang]}
                </span>
              </div>

              <div className="space-y-3.5 text-[15px] sm:text-[16.5px] leading-[1.68] text-[#BDBDBD] max-w-xl">
                {active.bio[lang].map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Full 9-Member Crew Roster Grid */}
      <section className="pt-10 border-t border-[#313131]">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <h2 className="text-[28px] sm:text-[36px] font-bold uppercase tracking-[-0.02em]">
            <span className="text-[#E34510]">anhem</span>
            <span className="text-[#F3F4F6]">Shoot</span>
          </h2>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666]">
            {lang === 'vi' ? 'BẤM CHỌN TỪNG ANH EM ĐỂ XEM CHI TIẾT' : 'CLICK ANY MEMBER TO SPOTLIGHT'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-5">
          {TEAM_MEMBERS.map((member, idx) => {
            const isSelected = member.id === active.id
            return (
              <button
                key={member.id}
                type="button"
                data-cursor="VIEW"
                onClick={() => selectMember(member.id)}
                className={`group text-left flex flex-col bg-[#050505] border transition-colors cursor-pointer overflow-hidden ${
                  isSelected
                    ? 'border-[#E34510]'
                    : 'border-[#313131] hover:border-[#E34510]'
                }`}
              >
                <div className="relative w-full aspect-[3/4] bg-black overflow-hidden">
                  <img
                    src={member.photo}
                    alt={`${member.firstName} ${member.lastName}`}
                    loading="lazy"
                    style={{ objectPosition: member.photoPos ?? '50% 15%' }}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      isSelected
                        ? 'grayscale-0 scale-[1.03]'
                        : 'grayscale-[65%] group-hover:grayscale-0 group-hover:scale-105'
                    }`}
                  />
                  <span className="absolute top-2.5 left-2.5 font-mono-label text-[9px] font-bold px-1.5 py-0.5 bg-black/75 border border-[#E34510]/70 text-white tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-3 sm:p-4 flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span
                      className={`text-[14px] sm:text-[17px] font-bold uppercase tracking-[0.02em] leading-tight transition-colors ${
                        isSelected
                          ? 'text-[#E34510]'
                          : 'text-[#F3F4F6] group-hover:text-[#E34510]'
                      }`}
                    >
                      {member.firstName} {member.lastName}
                    </span>
                    {member.nickname && (
                      <span className="font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.1em] text-[#E34510]">
                        · {member.nickname}
                      </span>
                    )}
                  </div>
                  <span className="font-mono-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] text-[#666666] line-clamp-2">
                    {member.role[lang]}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-mono-label text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.12em] text-[#BDBDBD]">
                    <DotPinIcon className="w-3 h-3 shrink-0" />
                    <span className="truncate">{member.origin[lang]}</span>
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* ON SET — B&W Crossfade Crew Slideshow (locked horizontal 16:9 frame) */}
      <section className="mt-16 md:mt-24 pt-10 border-t border-[#313131]">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510] mb-1.5">
              [ {lang === 'vi' ? 'HẬU TRƯỜNG · B&W ARCHIVE' : 'BEHIND THE SCENES · B&W ARCHIVE'} ]
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-bold uppercase tracking-[-0.02em] text-[#F3F4F6]">
              ON SET <span className="text-[#E34510]">IN ACTION</span>
            </h2>
          </div>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#666666] tabular-nums">
            {String(slideIdx + 1).padStart(2, '0')} / {String(CREW_BTS_SLIDES.length).padStart(2, '0')}
          </span>
        </div>

        <div className="relative w-full aspect-[16/9] max-h-[72vh] bg-[#050505] border border-[#313131] rounded-[6px] overflow-hidden">
          {CREW_BTS_SLIDES.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={`anhemShoot on set ${i + 1}`}
              loading="lazy"
              style={{
                objectPosition: slide.pos ?? '50% 50%',
                transitionProperty: 'opacity, transform',
              }}
              className={`absolute inset-0 w-full h-full object-cover grayscale contrast-[1.12] transition-opacity duration-[1200ms] ease-in-out ${
                i === slideIdx ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-100'
              }`}
            />
          ))}

          {/* Bottom cinematic scrim & HUD controls */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/90 flex items-center gap-2 pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-[#E34510] animate-pulse" />
              REC · ANHEMSHOOT ON SET
            </span>

            {/* Clickable progress pills */}
            <div className="flex items-center gap-1.5">
              {CREW_BTS_SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1.5 transition-all duration-300 cursor-pointer ${
                    i === slideIdx
                      ? 'w-7 bg-[#E34510]'
                      : 'w-2 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

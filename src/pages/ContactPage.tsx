import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ProjectBriefForm } from '../components/ProjectBriefForm'
import { LocationSocialBlock } from '../components/LocationSocialBlock'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO } from '../data/site'
import type { BriefPrefill } from '../utils/projectCredits'

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const

interface ContactPageProps {
  onOpenZalo: () => void
  briefPrefill?: BriefPrefill | null
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenZalo, briefPrefill }) => {
  const { lang, theme } = usePreferences()

  useEffect(() => {
    if (!briefPrefill) return
    const timer = window.setTimeout(() => {
      document.getElementById('project-brief-anchor')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 180)
    return () => window.clearTimeout(timer)
  }, [briefPrefill])

  return (
    <div className="pt-[98px] md:pt-[148px] pb-20 md:pb-24 px-3.5 sm:px-5 md:px-10 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CINEMA }}
          className="lg:col-span-5"
        >
          <p className="font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3">
            [ {lang === 'vi' ? 'LIÊN HỆ · ĐẶT LỊCH' : 'CONTACT · BOOKING'} ]
          </p>
          <h1 className="text-[42px] sm:text-[66px] md:text-[78px] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
            <span className="block text-[#F3F4F6]">DROP</span>
            <span className="block text-[#E34510]">US</span>
            <span className="block text-[#F3F4F6]">A LINE</span>
          </h1>
          <p className="mt-4 sm:mt-6 text-[13.5px] sm:text-[15px] leading-relaxed text-[#BDBDBD] max-w-sm">
            {lang === 'vi'
              ? 'Trao đổi trực tiếp về dự án TVC, Viral Video, Live Performance, Recap sự kiện, Short-form Video hoặc Chụp ảnh thương mại tại Sài Gòn và toàn quốc.'
              : 'Get in touch directly for TVCs, Viral Videos, Live Performances, Event Recaps, Short-form Reels or Commercial Photography in Saigon and nationwide.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_CINEMA }}
          className="lg:col-span-7 flex flex-col gap-7 sm:gap-10"
        >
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

          <LocationSocialBlock onOpenZalo={onOpenZalo} />
        </motion.div>
      </div>

      <div id="project-brief-anchor" className="scroll-mt-24">
        <ProjectBriefForm open={true} onOpenZalo={onOpenZalo} initialPrefill={briefPrefill} />
      </div>

      {/* Oversized Lucas Brand Signature */}
      <div className="mt-20 pt-12 border-t border-[#313131] flex justify-center">
        <img
          src="/logolucas.png"
          alt="Lucas Tran"
          className={`w-full max-w-[540px] md:max-w-[780px] h-auto object-contain select-none opacity-95 ${
            theme === 'light' ? 'brightness-0' : ''
          }`}
        />
      </div>
    </div>
  )
}

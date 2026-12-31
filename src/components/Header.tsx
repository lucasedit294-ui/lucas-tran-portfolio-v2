import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { LucasLogo } from './LucasLogo'

export type PageId =
  | 'home'
  | 'about'
  | 'expertise'
  | 'projects'
  | 'works'
  | 'albums'
  | 'photo'
  | 'gallery'
  | 'articles'
  | 'team'
  | 'contact'

interface HeaderProps {
  activePage: PageId
  onNavigate: (page: PageId, opts?: { sectionId?: string }) => void
}

const expertiseSubItems: Record<'vi' | 'en', { page: PageId; id: string; label: string }[]> = {
  vi: [
    { page: 'expertise', id: 'exp-video', label: 'SẢN XUẤT VIDEO / TVC' },
    { page: 'expertise', id: 'exp-short', label: 'SHORT-FORM VIDEO (9:16)' },
    { page: 'expertise', id: 'exp-film', label: 'SẢN XUẤT PHIM & HẬU KỲ' },
    { page: 'expertise', id: 'exp-photo', label: 'CHỤP ẢNH STUDIO & SỰ KIỆN' },
    { page: 'expertise', id: 'exp-led', label: 'MOTION VISUAL LED & ĐỒ HOẠ' },
    { page: 'expertise', id: 'exp-live', label: 'LIVESTREAM & CHIẾN LƯỢC' },
    { page: 'about', id: 'about-gear', label: 'THIẾT BỊ & CÔNG CỤ' },
  ],
  en: [
    { page: 'expertise', id: 'exp-video', label: 'VIDEO & TVC PRODUCTION' },
    { page: 'expertise', id: 'exp-short', label: 'SHORT-FORM VIDEO (9:16)' },
    { page: 'expertise', id: 'exp-film', label: 'FILM PRODUCTION & POST' },
    { page: 'expertise', id: 'exp-photo', label: 'STUDIO & EVENT PHOTO' },
    { page: 'expertise', id: 'exp-led', label: 'STAGE VISUAL LED & DESIGN' },
    { page: 'expertise', id: 'exp-live', label: 'LIVESTREAM & STRATEGY' },
    { page: 'about', id: 'about-gear', label: 'GEAR & WORKFLOW' },
  ],
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const { theme, toggleTheme, lang, toggleLang } = usePreferences()
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSubOpen, setMobileSubOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const navLinkClass = (isActive: boolean) =>
    `text-[13px] lg:text-[15px] font-bold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
      isActive ? 'text-[#E34510]' : 'text-[#666666] hover:text-[#F3F4F6]'
    }`

  const go = (page: PageId, opts?: { sectionId?: string }) => {
    setMobileOpen(false)
    setDropdownOpen(false)
    onNavigate(page, opts)
  }

  const labels =
    lang === 'vi'
      ? {
          home: 'TRANG CHỦ',
          about: 'GIỚI THIỆU',
          expertise: 'CHUYÊN MÔN',
          projects: 'DỰ ÁN',
          gallery: 'THƯ VIỆN',
          articles: 'BÀI VIẾT',
          team: 'LUCASTEAM',
          contact: 'LIÊN HỆ',
        }
      : {
          home: 'HOME',
          about: 'ABOUT',
          expertise: 'EXPERTISE',
          projects: 'PROJECTS',
          gallery: 'GALLERY',
          articles: 'ARTICLES',
          team: 'LUCASTEAM',
          contact: 'CONTACT',
        }

  const isProjectsActive =
    activePage === 'projects' ||
    activePage === 'works' ||
    activePage === 'albums' ||
    activePage === 'photo'

  const subItems = expertiseSubItems[lang]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/84 backdrop-blur-md border-b border-[#313131]/70 md:h-[82px]'
            : 'bg-black/84 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b border-[#313131]/50 md:border-b-0 md:h-[104px]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-[50px] md:h-full px-3.5 md:px-10 flex items-center justify-between gap-3 md:gap-4">
          {/* Desktop Navigation on the LEFT */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary">
            <button type="button" onClick={() => go('home')} className={navLinkClass(activePage === 'home')}>
              {labels.home}
            </button>
            <button type="button" onClick={() => go('about')} className={navLinkClass(activePage === 'about')}>
              {labels.about}
            </button>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => go('expertise')}
                className={`inline-flex items-center gap-1 ${navLinkClass(activePage === 'expertise')}`}
                aria-expanded={dropdownOpen}
              >
                <span>{labels.expertise}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#E34510]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="dropdown-panel absolute left-0 top-full mt-4 w-[250px] bg-black border border-[#F3F4F6] py-1 z-50"
                  >
                    {subItems.map((sub, idx) => (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={() => go(sub.page, { sectionId: sub.id })}
                        className={`w-full text-left px-5 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#BDBDBD] hover:text-[#E34510] hover:bg-white/[0.04] transition-colors cursor-pointer ${
                          idx !== subItems.length - 1 ? 'border-b border-[#313131]' : ''
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => go('projects')}
              className={navLinkClass(isProjectsActive)}
            >
              {labels.projects}
            </button>
            <button type="button" onClick={() => go('gallery')} className={navLinkClass(activePage === 'gallery')}>
              {labels.gallery}
            </button>
            <button type="button" onClick={() => go('articles')} className={navLinkClass(activePage === 'articles')}>
              {labels.articles}
            </button>
            <button
              type="button"
              onClick={() => go('team')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] border text-[12px] lg:text-[13.5px] font-bold uppercase tracking-[0.08em] transition-all duration-200 cursor-pointer whitespace-nowrap ${
                activePage === 'team'
                  ? 'bg-[#E34510] border-[#E34510] text-white shadow-[0_0_16px_rgba(227,69,16,0.45)]'
                  : 'border-[#E34510] bg-[#E34510]/15 text-[#F3F4F6] hover:bg-[#E34510] hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${
                  activePage === 'team' ? 'bg-white' : 'bg-[#E34510] animate-pulse'
                }`}
              />
              {labels.team}
            </button>
            <button type="button" onClick={() => go('contact')} className={navLinkClass(activePage === 'contact')}>
              {labels.contact}
            </button>
          </nav>

          {/* Mobile left quick controls */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              className="font-mono-label text-[10px] font-bold uppercase h-8 px-2 border border-[#313131] text-[#F3F4F6] inline-flex items-center justify-center cursor-pointer"
              aria-label="Chuyển ngôn ngữ"
            >
              {lang === 'vi' ? 'VN' : 'EN'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="w-8 h-8 border border-[#313131] text-[#F3F4F6] inline-flex items-center justify-center cursor-pointer"
              aria-label="Chuyển sáng tối"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Right cluster: Controls (desktop) + Logo */}
          <div className="flex items-center gap-2.5 md:gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                className="font-mono-label text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1.5 border border-[#313131] hover:border-[#E34510] text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
                title="Switch Language (VN / EN)"
                aria-label="Switch Language"
              >
                <span className={lang === 'vi' ? 'text-[#E34510]' : 'text-[#666666]'}>VN</span>
                <span className="mx-1 text-[#666666]">/</span>
                <span className={lang === 'en' ? 'text-[#E34510]' : 'text-[#666666]'}>EN</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center justify-center w-8 h-8 border border-[#313131] hover:border-[#E34510] text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
                title={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
                aria-label="Toggle Light/Dark theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => go('home')}
              className="inline-flex items-center hover:opacity-90 transition-opacity cursor-pointer"
              aria-label="Lucas Tran Home"
            >
              <LucasLogo className="w-8 h-8 md:w-11 md:h-11" showSubtitle />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* Miniature-Desktop Single-Row Quick Navigation Ribbon (Mobile Only, keeps total sticky header ~86px) */}
        <div className="relative md:hidden border-t border-[#313131]/60 h-[36px]">
          <nav
            data-testid="mobile-quick-nav"
            aria-label="Mobile quick navigation"
            className="h-full flex items-center overflow-x-auto no-scrollbar pl-3.5 pr-8 gap-3.5"
          >
            {(
              [
                ['home', labels.home, activePage === 'home'],
                ['projects', labels.projects, isProjectsActive],
                ['team', labels.team, activePage === 'team'],
                ['gallery', labels.gallery, activePage === 'gallery'],
                ['expertise', labels.expertise, activePage === 'expertise'],
                ['about', labels.about, activePage === 'about'],
                ['articles', labels.articles, activePage === 'articles'],
                ['contact', labels.contact, activePage === 'contact'],
              ] as [PageId, string, boolean][]
            ).map(([id, label, isActive]) => (
              <button
                key={`mob-ribbon-${id}`}
                type="button"
                onClick={() => go(id)}
                className={`relative h-full inline-flex items-center gap-1 font-mono-label text-[9.5px] font-bold uppercase tracking-[0.11em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  id === 'team'
                    ? isActive
                      ? 'text-[#E34510]'
                      : 'text-[#F3F4F6]'
                    : isActive
                    ? 'text-[#E34510]'
                    : 'text-[#BDBDBD]'
                }`}
              >
                {id === 'team' && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#E34510] shrink-0"
                  />
                )}
                <span>{label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E34510]"
                  />
                )}
              </button>
            ))}
          </nav>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-0 w-7 bg-gradient-to-l from-black/90 via-black/40 to-transparent"
          />
        </div>
      </header>

      {/* Mobile Off-canvas Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: theme === 'dark' ? '#000000' : '#f5f4f0' }}
              className="relative z-10 h-full w-[82vw] max-w-[340px] bg-black border-r border-[#313131] flex flex-col justify-between p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#313131]">
                  <span className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#F3F4F6]">
                    LUCAS <span className="text-[#E34510]">TRAN</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-1.5 text-[#F3F4F6] hover:text-[#E34510] transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6 stroke-[1.75]" />
                  </button>
                </div>

                <nav className="flex flex-col mt-2">
                  {(
                    [
                      ['home', labels.home],
                      ['about', labels.about],
                    ] as [PageId, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => go(id)}
                      className={`py-4 border-b border-[#313131] text-left text-[18px] font-bold uppercase tracking-[0.06em] cursor-pointer ${
                        activePage === id ? 'text-[#E34510]' : 'text-[#F3F4F6]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}

                  <div className="border-b border-[#313131]">
                    <button
                      type="button"
                      onClick={() => setMobileSubOpen((v) => !v)}
                      className="w-full py-4 flex items-center justify-between text-[18px] font-bold uppercase tracking-[0.06em] text-[#F3F4F6] cursor-pointer"
                    >
                      <span>{labels.expertise}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${
                          mobileSubOpen ? 'rotate-180 text-[#E34510]' : 'text-[#666666]'
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileSubOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 flex flex-col gap-1 pl-3">
                            {subItems.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => go(sub.page, { sectionId: sub.id })}
                                className="py-2 text-left text-[13px] font-bold uppercase tracking-[0.06em] text-[#BDBDBD] hover:text-[#E34510] cursor-pointer"
                              >
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {(
                    [
                      ['projects', labels.projects],
                      ['gallery', labels.gallery],
                      ['articles', labels.articles],
                      ['team', labels.team],
                      ['contact', labels.contact],
                    ] as [PageId, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => go(id)}
                      className={`py-4 border-b border-[#313131] text-left text-[18px] font-bold uppercase tracking-[0.06em] cursor-pointer flex items-center justify-between ${
                        id === 'team'
                          ? `pl-3 border-l-2 border-l-[#E34510] ${activePage === 'team' ? 'text-[#E34510]' : 'text-[#F3F4F6]'}`
                          : id === 'projects'
                          ? isProjectsActive
                            ? 'text-[#E34510]'
                            : 'text-[#F3F4F6]'
                          : activePage === id
                          ? 'text-[#E34510]'
                          : 'text-[#F3F4F6]'
                      }`}
                    >
                      <span>{label}</span>
                      {id === 'team' && (
                        <span className="font-mono-label text-[9px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 bg-[#E34510] text-white">
                          CREW
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#313131]">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                  BASED IN SAIGON, VIETNAM
                </p>
                <a
                  href="mailto:Lucasdesign904@gmail.com"
                  className="mt-2 block text-[14px] font-bold text-[#E34510]"
                >
                  Lucasdesign904@gmail.com
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

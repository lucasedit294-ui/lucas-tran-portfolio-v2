import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { EXPERTISE_LIST, GEAR_LIST } from '../data/site'

interface ExpertiseModalProps {
  open: boolean
  focusId?: string
  onClose: () => void
}

export const ExpertiseModal: React.FC<ExpertiseModalProps> = ({ open, focusId, onClose }) => {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Lĩnh vực chuyên môn và thiết bị"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[980px] max-h-[88vh] overflow-y-auto bg-[#050505] border border-[#313131] p-6 md:p-10"
          >
            <div className="flex items-start justify-between border-b border-[#313131] pb-5 mb-7">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510] mb-1">
                  LUCAS TRAN PRODUCTIONS
                </p>
                <h2 className="text-[28px] md:text-[40px] font-bold uppercase leading-none tracking-[-0.02em]">
                  <span className="text-[#E34510]">EXPERTISE</span>{' '}
                  <span className="text-[#F3F4F6]">&amp; GEAR</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-[#F3F4F6] hover:text-[#E34510] transition-colors p-1 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* 4 Expertise items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 mb-10">
              {EXPERTISE_LIST.map((item, idx) => {
                const isFocused = focusId === item.id
                return (
                  <div
                    key={item.id}
                    className={`border-t pt-4 transition-colors ${
                      isFocused ? 'border-[#E34510]' : 'border-[#313131]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="text-[18px] font-bold uppercase text-[#F3F4F6]">
                        <span className="font-mono-label text-[12px] text-[#E34510] mr-2">
                          0{idx + 1}
                        </span>
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#666666] mb-2">
                      {item.tag}
                    </p>
                    <p className="text-[14px] leading-relaxed text-[#BDBDBD]">{item.description}</p>
                  </div>
                )
              })}
            </div>

            {/* 8 Production Gear & Tools rows */}
            <div className={`border-t pt-7 ${focusId === 'gear' ? 'border-[#E34510]' : 'border-[#313131]'}`}>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510] mb-4">
                PRODUCTION GEAR &amp; WORKFLOW
              </p>
              <div className="divide-y divide-[#313131]">
                {GEAR_LIST.map((g) => (
                  <div
                    key={g.label}
                    className="py-3 grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-4 text-[13px]"
                  >
                    <div className="md:col-span-3 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#666666]">
                      {g.label}
                    </div>
                    <div className="md:col-span-6 font-medium text-[#F3F4F6]">{g.item}</div>
                    <div className="md:col-span-3 text-[#BDBDBD] md:text-right">{g.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#313131] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[13px] text-[#BDBDBD]">
                Sẵn sàng trao đổi brief TVC, Viral Video, Short-form hoặc sự kiện?
              </p>
              <a
                href="mailto:Lucasdesign904@gmail.com"
                className="inline-flex items-center justify-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors"
              >
                <span>HỢP TÁC CÙNG TÔI</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

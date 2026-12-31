import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { SITE_INFO } from '../data/site'

interface ZaloQrModalProps {
  open: boolean
  onClose: () => void
}

export const ZaloQrModal: React.FC<ZaloQrModalProps> = ({ open, onClose }) => {
  const { lang } = usePreferences()
  const zaloUrl = 'https://zalo.me/0396697926'
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=10&data=${encodeURIComponent(
    zaloUrl
  )}`

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Zalo QR Code"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] bg-[#080808] border border-[#313131] p-7 text-center relative"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 text-[#BDBDBD] hover:text-[#E34510] transition-colors cursor-pointer"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#E34510] mb-1">
              ZALO DIRECT
            </p>
            <h3 className="text-[22px] font-bold uppercase tracking-[0.02em] text-[#F3F4F6] mb-5">
              LUCAS TRAN
            </h3>

            <div className="inline-block bg-white p-2.5 border border-[#313131] mb-5">
              <img
                src={qrUrl}
                alt="Zalo QR 0396697926"
                className="w-[210px] h-[210px] block"
              />
            </div>

            <p className="font-mono-label text-[13px] font-bold tracking-[0.14em] text-[#F3F4F6] mb-1">
              {SITE_INFO.phone}
            </p>
            <p className="text-[12px] text-[#BDBDBD] mb-6">
              {lang === 'vi'
                ? 'Quét mã QR bằng Zalo để trao đổi nhanh về dự án'
                : 'Scan with Zalo for quick project inquiries'}
            </p>

            <a
              href={zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E34510] hover:bg-[#f25924] text-white px-5 py-3 font-mono-label text-[11px] font-bold uppercase tracking-[0.18em] transition-colors"
            >
              <span>{lang === 'vi' ? 'MỞ ZALO NGAY' : 'OPEN ZALO CHAT'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

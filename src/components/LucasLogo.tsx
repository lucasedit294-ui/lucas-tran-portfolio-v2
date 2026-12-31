import React from 'react'

interface LucasLogoProps {
  className?: string
  showSubtitle?: boolean
}

/**
 * Geometric square monogram mark inspired by Zorba's iconic right-aligned mark,
 * customized for LUCAS TRAN with orange (#E34510) + white contour lines.
 */
export const LucasLogo: React.FC<LucasLogoProps> = ({
  className = 'w-12 h-12',
  showSubtitle = false,
}) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {showSubtitle && (
        <div className="hidden lg:flex flex-col items-end leading-tight text-right">
          <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#F3F4F6]">
            LUCAS <span className="text-[#E34510]">TRAN</span>
          </span>
          <span className="font-mono-label text-[9px] tracking-[0.18em] uppercase text-[#666666]">
            SAIGON, VN
          </span>
        </div>
      )}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Lucas Tran Logo"
      >
        <rect x="2" y="2" width="60" height="60" stroke="#F3F4F6" strokeWidth="1.5" />
        {/* Concentric optical viewfinder / wave L-mark */}
        <path d="M16 14V48H48" stroke="#F3F4F6" strokeWidth="3.2" strokeLinecap="square" />
        <path d="M23 14V41H48" stroke="#E34510" strokeWidth="2.6" strokeLinecap="square" />
        <path d="M30 14V34H48" stroke="#F3F4F6" strokeWidth="1.8" strokeLinecap="square" />
        <rect x="37" y="14" width="11" height="11" fill="#E34510" />
      </svg>
    </div>
  )
}

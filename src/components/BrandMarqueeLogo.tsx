import React, { useState } from 'react'
import type { BrandLogo } from '../data/site'
import { handleMediaErrorWithFlatFallback } from '../utils/mediaFallback'

interface BrandMarqueeLogoProps {
  brand: BrandLogo
  tier: 1 | 2
}

export const BrandMarqueeLogo: React.FC<BrandMarqueeLogoProps> = ({ brand, tier }) => {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        className={`font-bold uppercase tracking-[0.14em] whitespace-nowrap select-none transition-opacity duration-300 ${
          tier === 1
            ? 'text-[13px] sm:text-[15px] md:text-[17px] text-[#F3F4F6]/80 hover:text-[#F3F4F6]'
            : 'text-[12px] sm:text-[14px] md:text-[15px] text-[#BDBDBD]/80 hover:text-[#F3F4F6]'
        }`}
      >
        {brand.name}
      </span>
    )
  }

  return (
    <img
      src={brand.logoUrl}
      alt={brand.name}
      loading="eager"
      decoding="async"
      draggable={false}
      onError={(e) => handleMediaErrorWithFlatFallback(e, () => setFailed(true))}
      className={`w-auto object-contain brightness-0 invert transition-opacity duration-300 ${
        tier === 1
          ? `opacity-85 hover:opacity-100 ${brand.scaleClass ?? 'max-h-[28px] md:max-h-[36px]'}`
          : `opacity-70 hover:opacity-100 ${brand.scaleClass ?? 'max-h-[26px] md:max-h-[34px]'}`
      }`}
    />
  )
}

import React from 'react'

/**
 * 4 Minimalist Dot-Matrix Icons inspired by the old Framer portfolio's dot-design aesthetic.
 * Transitions from crisp monochrome to vibrant #E34510 on parent card hover (`group-hover`).
 */
const DotGrid: React.FC<{ pattern: number[][]; className?: string }> = ({
  pattern,
  className = 'w-12 h-12',
}) => {
  const rows = pattern.length
  const cols = pattern[0].length
  const step = 10
  return (
    <svg
      viewBox={`0 0 ${cols * step} ${rows * step}`}
      className={`${className} transition-transform duration-500 group-hover:scale-110`}
      fill="none"
      aria-hidden="true"
    >
      {pattern.map((row, r) =>
        row.map((val, c) =>
          val ? (
            <circle
              key={`${r}-${c}`}
              cx={c * step + step / 2}
              cy={r * step + step / 2}
              r={val === 2 ? 3.5 : 2.9}
              className={`transition-all duration-300 ${
                val === 2
                  ? 'fill-[#E34510] group-hover:fill-[#F3F4F6]'
                  : 'fill-[#F3F4F6]/80 group-hover:fill-[#E34510]'
              }`}
            />
          ) : null
        )
      )}
    </svg>
  )
}

const VIDEO_PLAY_DOTS = [
  [1, 0, 0, 0, 0, 0, 0],
  [1, 1, 1, 0, 0, 0, 0],
  [1, 1, 2, 1, 1, 0, 0],
  [1, 1, 2, 2, 1, 1, 1],
  [1, 1, 2, 1, 1, 0, 0],
  [1, 1, 1, 0, 0, 0, 0],
  [1, 0, 0, 0, 0, 0, 0],
]

const DESIGN_GRID_DOTS = [
  [1, 1, 1, 0, 2, 2, 2],
  [1, 0, 1, 0, 2, 0, 2],
  [1, 1, 1, 0, 2, 2, 2],
  [0, 0, 0, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 2, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1],
]

const STRATEGY_CHART_DOTS = [
  [0, 0, 0, 0, 0, 2, 2],
  [0, 0, 0, 0, 2, 0, 2],
  [0, 0, 0, 1, 0, 0, 1],
  [0, 0, 1, 0, 0, 0, 1],
  [0, 1, 0, 0, 1, 0, 1],
  [1, 0, 0, 1, 1, 0, 1],
  [1, 1, 1, 1, 1, 1, 1],
]

const PHOTO_APERTURE_DOTS = [
  [0, 0, 1, 1, 1, 0, 0],
  [0, 1, 0, 0, 0, 1, 0],
  [1, 0, 0, 2, 0, 0, 1],
  [1, 0, 2, 2, 2, 0, 1],
  [1, 0, 0, 2, 0, 0, 1],
  [0, 1, 0, 0, 0, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
]

export const DotExpertiseIcon: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-12 h-12',
}) => {
  switch (id) {
    case 'video':
      return <DotGrid pattern={VIDEO_PLAY_DOTS} className={className} />
    case 'graphic':
      return <DotGrid pattern={DESIGN_GRID_DOTS} className={className} />
    case 'strategy':
      return <DotGrid pattern={STRATEGY_CHART_DOTS} className={className} />
    case 'photo':
    default:
      return <DotGrid pattern={PHOTO_APERTURE_DOTS} className={className} />
  }
}

/* Social platform dot-matrix glyphs (7x7) */
const FACEBOOK_DOTS = [
  [0, 0, 0, 2, 2, 2, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 1, 1, 2, 1, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
]

const VIMEO_DOTS = [
  [1, 1, 0, 0, 0, 2, 2],
  [1, 1, 0, 0, 0, 1, 1],
  [0, 1, 1, 0, 1, 1, 0],
  [0, 1, 1, 0, 1, 1, 0],
  [0, 0, 1, 2, 1, 0, 0],
  [0, 0, 1, 2, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
]

const LINKEDIN_DOTS = [
  [2, 2, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0],
  [1, 1, 0, 1, 1, 2, 0],
  [1, 1, 0, 1, 0, 1, 1],
  [1, 1, 0, 1, 0, 1, 1],
  [1, 1, 0, 1, 0, 1, 1],
  [1, 1, 0, 1, 0, 1, 1],
]

const ZALO_DOTS = [
  [1, 1, 1, 1, 1, 2, 2],
  [0, 0, 0, 0, 1, 1, 0],
  [0, 0, 0, 1, 1, 0, 0],
  [0, 0, 2, 2, 0, 0, 0],
  [0, 1, 1, 0, 0, 0, 0],
  [1, 1, 0, 0, 0, 0, 0],
  [2, 1, 1, 1, 1, 1, 1],
]

export const DotSocialIcon: React.FC<{
  platform: string
  className?: string
}> = ({ platform, className = 'w-6 h-6' }) => {
  switch (platform.toUpperCase()) {
    case 'FACEBOOK':
      return <DotGrid pattern={FACEBOOK_DOTS} className={className} />
    case 'VIMEO':
      return <DotGrid pattern={VIMEO_DOTS} className={className} />
    case 'LINKEDIN':
      return <DotGrid pattern={LINKEDIN_DOTS} className={className} />
    case 'ZALO':
    default:
      return <DotGrid pattern={ZALO_DOTS} className={className} />
  }
}

/* Location pin dot-matrix glyph (7x7) */
const LOCATION_PIN_DOTS = [
  [0, 0, 1, 1, 1, 0, 0],
  [0, 1, 0, 2, 0, 1, 0],
  [0, 1, 2, 2, 2, 1, 0],
  [0, 1, 0, 2, 0, 1, 0],
  [0, 0, 1, 0, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 2, 0, 0, 0],
]

export const DotPinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <DotGrid pattern={LOCATION_PIN_DOTS} className={className} />
)

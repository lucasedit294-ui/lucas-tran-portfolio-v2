import React from 'react'

interface LucasMiniMascotProps {
  /** Compact bust icon for the chat dialog header, or waving portrait for the floating trigger */
  variant?: 'portrait' | 'avatar'
  /** Intensifies waving when hovered or actively greeting */
  excited?: boolean
  className?: string
}

/**
 * Minimalist monoline retro-robot portrait inspired by classic geometric line-art bots,
 * customized with subtle filmmaking details: a tiny clapperboard brow cap, REC tally
 * antenna tip, asymmetric cinema-lens eye, and an articulated waving pincer arm.
 */
export const LucasMiniMascot: React.FC<LucasMiniMascotProps> = ({
  variant = 'portrait',
  excited = false,
  className = '',
}) => {
  if (variant === 'avatar') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* Subtle viewfinder corners */}
        <path
          d="M5 12V5H12M59 12V5H52M5 52V59H12M59 52V59H52"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeLinecap="square"
        />

        {/* REC tally antenna */}
        <line
          x1="44"
          y1="17"
          x2="44"
          y2="10"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="44" cy="8.5" r="2.6" fill="#E34510" />

        {/* Mini director's clapper top bar */}
        <rect
          x="16"
          y="16.5"
          width="32"
          height="5.5"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="2.1"
          fill="#050505"
        />
        <path
          d="M22 22L25 16.5M30 22L33 16.5M38 22L41 16.5"
          stroke="#E34510"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Ear nubs */}
        <rect
          x="11"
          y="27"
          width="5"
          height="9"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="2.1"
        />
        <rect
          x="48"
          y="27"
          width="5"
          height="9"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="2.1"
        />

        {/* Boxy head */}
        <rect
          x="16"
          y="22"
          width="32"
          height="22"
          rx="3"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="#050505"
        />

        {/* Left eye: classic rounded square */}
        <rect
          x="22.5"
          y="28"
          width="5.5"
          height="5.5"
          rx="1.4"
          stroke="currentColor"
          strokeWidth="2"
        />

        {/* Right eye: cinema camera lens */}
        <circle cx="38.5" cy="30.8" r="3.8" stroke="currentColor" strokeWidth="2" />
        <circle cx="38.5" cy="30.8" r="1.4" fill="#E34510" />

        {/* Friendly geometric smile */}
        <path
          d="M24 38.2L26.5 40H37.5L40 38.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Neck & bust shoulders */}
        <path d="M29 44V48M35 44V48" stroke="currentColor" strokeWidth="2.1" />
        <path
          d="M17 58V51.5C17 49.6 18.6 48 20.5 48H43.5C45.4 48 47 49.6 47 51.5V58"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Tiny play badge on chest */}
        <path d="M30.5 52.2L35 54.6L30.5 57V52.2Z" fill="#E34510" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 96 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle cinema viewfinder corner brackets */}
      <path
        d="M5 13V5H13M91 13V5H83M5 73V81H13M91 73V81H83"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.35"
        strokeLinecap="square"
      />

      {/* Whole portrait gently floats */}
      <g className="lucas-mascot-bob">
        {/* Hinged mini clapperboard + REC tally antenna */}
        <g className="lucas-mascot-clapper">
          {/* Antenna stalk */}
          <line
            x1="56"
            y1="19"
            x2="56"
            y2="11"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Glowing cinema REC tip */}
          <circle
            cx="56"
            cy="9"
            r="3"
            fill="#E34510"
            className="lucas-mascot-rec"
          />
          {/* Tilted clapperboard top strip */}
          <rect
            x="23"
            y="18.5"
            width="38"
            height="6.2"
            rx="1.6"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="var(--mascot-fill, #050505)"
          />
          <path
            d="M29.5 24.5L33 18.8M38.5 24.5L42 18.8M47.5 24.5L51 18.8"
            stroke="#E34510"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>

        {/* Side ear nubs */}
        <rect
          x="17.5"
          y="30.5"
          width="5.5"
          height="10.5"
          rx="1.6"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="var(--mascot-fill, #050505)"
        />
        <rect
          x="61"
          y="30.5"
          width="5.5"
          height="10.5"
          rx="1.6"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="var(--mascot-fill, #050505)"
        />

        {/* Boxy retro robot head */}
        <rect
          x="23"
          y="24.8"
          width="38"
          height="26.2"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="var(--mascot-fill, #050505)"
        />

        {/* Eyes group with subtle natural blink */}
        <g className="lucas-mascot-eyes">
          {/* Left eye: geometric rounded square from reference */}
          <rect
            x="30.5"
            y="31.5"
            width="6.5"
            height="6.5"
            rx="1.6"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          {/* Right eye: minimalist cinema camera lens */}
          <circle cx="49" cy="34.8" r="4.5" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="49" cy="34.8" r="1.6" fill="#E34510" />
        </g>

        {/* Geometric friendly robot smile */}
        <path
          d="M32 43.5L35 46H49L52 43.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Neck */}
        <path d="M38.5 51.2V56.2M45.5 51.2V56.2" stroke="currentColor" strokeWidth="2.2" />

        {/* Portrait bust shoulders & chest plate */}
        <rect
          x="25"
          y="56.5"
          width="34"
          height="19.5"
          rx="2.6"
          stroke="currentColor"
          strokeWidth="2.3"
          fill="var(--mascot-fill, #050505)"
        />
        {/* Chest collar seam + minimal film play emblem */}
        <line x1="25.5" y1="65.5" x2="58.5" y2="65.5" stroke="currentColor" strokeWidth="1.9" />
        <ellipse
          cx="42"
          cy="65.5"
          rx="4.6"
          ry="5.2"
          stroke="currentColor"
          strokeWidth="2.1"
          fill="var(--mascot-fill, #050505)"
        />
        <path d="M40.7 63.3L44.4 65.5L40.7 67.7V63.3Z" fill="#E34510" />

        {/* Left resting shoulder & upper arm (portrait crop) */}
        <circle
          cx="21.5"
          cy="60.5"
          r="3.4"
          stroke="currentColor"
          strokeWidth="2.1"
          fill="var(--mascot-fill, #050505)"
        />
        <path
          d="M19.8 64L16.5 76"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Right articulated waving arm (shoulder -> upper arm -> elbow -> forearm -> C-pincer claw) */}
        <circle
          cx="62.5"
          cy="60.5"
          r="3.4"
          stroke="currentColor"
          strokeWidth="2.1"
          fill="var(--mascot-fill, #050505)"
        />
        <g
          className={
            excited ? 'lucas-mascot-arm lucas-mascot-arm-excited' : 'lucas-mascot-arm'
          }
        >
          {/* Upper arm angling outward to elbow */}
          <line
            x1="65.2"
            y1="59.2"
            x2="74.5"
            y2="52"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Elbow joint */}
          <circle
            cx="75.8"
            cy="50.8"
            r="3"
            stroke="currentColor"
            strokeWidth="2.1"
            fill="var(--mascot-fill, #050505)"
          />
          {/* Forearm waving upward */}
          <g className="lucas-mascot-forearm">
            <line
              x1="76.5"
              y1="47.8"
              x2="79.5"
              y2="35.8"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            {/* Wrist joint */}
            <circle
              cx="80.2"
              cy="33.5"
              r="2.6"
              stroke="currentColor"
              strokeWidth="2"
              fill="var(--mascot-fill, #050505)"
            />
            {/* Classic C-clamp pincer hand from reference */}
            <path
              d="M77.5 31.8L74.8 27.6L76.9 23.8M82.8 31.6L85.8 28.4L84.4 24.1"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Subtle cinema motion wave ticks */}
            <path
              d="M87.8 22.8C89.4 24.5 90.2 26.5 90.1 28.6"
              stroke="#E34510"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="lucas-mascot-wave-arc"
            />
          </g>
        </g>
      </g>
    </svg>
  )
}

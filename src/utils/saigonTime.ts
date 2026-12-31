export type SkyPhase = 'dawn' | 'day' | 'sunset' | 'night'

export interface SaigonTimeInfo {
  hours: number
  minutes: number
  seconds: number
  totalMinutes: number
  clockShort: string
  clockFull: string
  phase: SkyPhase
  isNight: boolean
  /** 0..1 progress along the daytime sun arc (05:30 -> 18:30) */
  sunProgress: number
  /** 0..1 progress along the nighttime moon arc (18:30 -> 05:30) */
  moonProgress: number
}

const DAWN_START = 5 * 60 + 30 // 05:30
const DAY_START = 7 * 60 // 07:00
const SUNSET_START = 17 * 60 // 17:00
const NIGHT_START = 18 * 60 + 30 // 18:30
const MINUTES_PER_DAY = 24 * 60

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value))
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

/**
 * Pure sky-phase & celestial-arc calculator from Saigon local hour/minute/second.
 */
export function computeSaigonSkyState(
  hours: number,
  minutes: number,
  seconds = 0
): SaigonTimeInfo {
  const h = ((Math.floor(hours) % 24) + 24) % 24
  const m = ((Math.floor(minutes) % 60) + 60) % 60
  const s = ((Math.floor(seconds) % 60) + 60) % 60
  const totalMinutes = h * 60 + m + s / 60

  let phase: SkyPhase
  if (totalMinutes >= DAWN_START && totalMinutes < DAY_START) {
    phase = 'dawn'
  } else if (totalMinutes >= DAY_START && totalMinutes < SUNSET_START) {
    phase = 'day'
  } else if (totalMinutes >= SUNSET_START && totalMinutes < NIGHT_START) {
    phase = 'sunset'
  } else {
    phase = 'night'
  }

  const isNight = phase === 'night'
  const sunProgress = clamp01((totalMinutes - DAWN_START) / (NIGHT_START - DAWN_START))

  const nightDuration = MINUTES_PER_DAY - (NIGHT_START - DAWN_START) // 11 hours = 660 min
  const nightElapsed =
    totalMinutes >= NIGHT_START
      ? totalMinutes - NIGHT_START
      : totalMinutes + (MINUTES_PER_DAY - NIGHT_START)
  const moonProgress = isNight ? clamp01(nightElapsed / nightDuration) : 0.5

  return {
    hours: h,
    minutes: m,
    seconds: s,
    totalMinutes,
    clockShort: `${pad2(h)}:${pad2(m)}`,
    clockFull: `${pad2(h)}:${pad2(m)}:${pad2(s)}`,
    phase,
    isNight,
    sunProgress,
    moonProgress,
  }
}

/**
 * Reads current wall-clock time in Ho Chi Minh City (Asia/Ho_Chi_Minh, GMT+7).
 */
export function getSaigonTimeInfo(date: Date = new Date()): SaigonTimeInfo {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(date)

    const hours = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
    const minutes = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
    const seconds = Number(parts.find((p) => p.type === 'second')?.value ?? 0)
    return computeSaigonSkyState(hours, minutes, seconds)
  } catch {
    // Fallback to UTC+7 math if Intl timeZone is unavailable
    const utcMs = date.getTime() + date.getTimezoneOffset() * 60_000
    const sgn = new Date(utcMs + 7 * 3_600_000)
    return computeSaigonSkyState(sgn.getHours(), sgn.getMinutes(), sgn.getSeconds())
  }
}

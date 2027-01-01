import type React from 'react'

/**
 * Local public subfolders that may be flattened into `/public/` root
 * when uploaded directly via GitHub's web file uploader.
 */
const FLATTENABLE_PUBLIC_PREFIXES = [
  '/brands/',
  '/team/',
  '/gallery/',
  '/posters/',
  '/press/',
  '/led-thumbs/',
  '/archive-thumbs/',
] as const

/**
 * Maps a nested local public asset path (e.g. `/brands/manulife.png` or `/team/lucas-tran.jpg`)
 * to its flat root equivalent (`/manulife.png`, `/lucas-tran.jpg`).
 * Returns `null` for external URLs or paths that are already at the root.
 */
export function getFlatPublicFallback(src: string | null | undefined): string | null {
  if (!src) return null
  const trimmed = src.trim()
  if (!trimmed.startsWith('/')) return null

  for (const prefix of FLATTENABLE_PUBLIC_PREFIXES) {
    if (trimmed.startsWith(prefix)) {
      const rest = trimmed.slice(prefix.length)
      if (rest && !rest.includes('/')) {
        return `/${rest}`
      }
    }
  }

  return null
}

/**
 * Handles `<img>` error events by first retrying the flat `/public/` root filename
 * before invoking an optional final fallback handler.
 */
export function handleMediaErrorWithFlatFallback(
  event: React.SyntheticEvent<HTMLImageElement>,
  onFinalFail?: (img: HTMLImageElement) => void
): void {
  const img = event.currentTarget
  if (img.dataset.flatFallbackTried !== '1') {
    const rawSrc = img.getAttribute('src') || ''
    const fallback = getFlatPublicFallback(rawSrc)
    if (fallback && fallback !== rawSrc) {
      img.dataset.flatFallbackTried = '1'
      img.src = fallback
      return
    }
  }

  onFinalFail?.(img)
}

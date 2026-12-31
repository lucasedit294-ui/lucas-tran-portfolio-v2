import type { GalleryItem } from '../data/site.ts'

/**
 * Deterministic PRNG (Mulberry32) used when a seed is provided (e.g. unit tests).
 */
function createSeededRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Returns a fresh Fisher-Yates shuffled copy of gallery items without mutating input.
 */
export function shuffleGalleryItems<T>(items: readonly T[], seed?: number): T[] {
  const result = [...items]
  const rng = typeof seed === 'number' ? createSeededRng(seed) : Math.random
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const tmp = result[i]
    result[i] = result[j]
    result[j] = tmp
  }
  return result
}

/**
 * Splits a gallery list into two roughly equal rows for dual opposing auto-scroll strips.
 */
export function splitIntoMarqueeRows(
  items: readonly GalleryItem[]
): [GalleryItem[], GalleryItem[]] {
  const midpoint = Math.ceil(items.length / 2)
  return [items.slice(0, midpoint), items.slice(midpoint)]
}

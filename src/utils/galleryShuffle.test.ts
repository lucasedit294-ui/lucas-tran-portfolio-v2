import test from 'node:test'
import assert from 'node:assert/strict'
import { VISUAL_GALLERY } from '../data/site.ts'
import { shuffleGalleryItems, splitIntoMarqueeRows } from './galleryShuffle.ts'

test('shuffleGalleryItems preserves all items without mutating input and varies by seed', () => {
  const originalIds = VISUAL_GALLERY.map((item) => item.id)
  const shuffledA = shuffleGalleryItems(VISUAL_GALLERY, 42)
  const shuffledB = shuffleGalleryItems(VISUAL_GALLERY, 999)

  assert.equal(shuffledA.length, VISUAL_GALLERY.length)
  assert.deepEqual(
    VISUAL_GALLERY.map((item) => item.id),
    originalIds,
    'original array must not be mutated'
  )
  assert.deepEqual(
    [...shuffledA.map((i) => i.id)].sort(),
    [...originalIds].sort(),
    'shuffled output must contain exact same IDs'
  )
  assert.notDeepEqual(
    shuffledA.map((i) => i.id),
    originalIds,
    'shuffled order should differ from original order'
  )
  assert.notDeepEqual(
    shuffledA.map((i) => i.id),
    shuffledB.map((i) => i.id),
    'different seeds must produce distinct shuffles'
  )
})

test('splitIntoMarqueeRows divides all frames evenly into two non-empty rows', () => {
  const shuffled = shuffleGalleryItems(VISUAL_GALLERY, 7)
  const [rowA, rowB] = splitIntoMarqueeRows(shuffled)
  assert.equal(rowA.length + rowB.length, shuffled.length)
  assert.ok(rowA.length >= 10)
  assert.ok(rowB.length >= 10)
  assert.ok(Math.abs(rowA.length - rowB.length) <= 1)
})

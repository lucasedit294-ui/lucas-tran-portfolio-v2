import assert from 'node:assert/strict'
import test from 'node:test'
import { getFlatPublicFallback } from './mediaFallback'

test('maps nested public media paths to flat root filenames', () => {
  assert.equal(getFlatPublicFallback('/brands/manulife.png'), '/manulife.png')
  assert.equal(getFlatPublicFallback('/team/lucas-tran.jpg'), '/lucas-tran.jpg')
  assert.equal(getFlatPublicFallback('/gallery/gallery-01.jpg'), '/gallery-01.jpg')
  assert.equal(getFlatPublicFallback('/posters/poster-3.jpg'), '/poster-3.jpg')
  assert.equal(getFlatPublicFallback('/press/press-05.jpg'), '/press-05.jpg')
  assert.equal(getFlatPublicFallback('/led-thumbs/led-04.jpg'), '/led-04.jpg')
  assert.equal(getFlatPublicFallback('/archive-thumbs/vimeo-12.jpg'), '/vimeo-12.jpg')
})

test('returns null for external URLs, already-flat paths, and unknown folders', () => {
  assert.equal(getFlatPublicFallback('https://framerusercontent.com/images/abc.png'), null)
  assert.equal(getFlatPublicFallback('/logolucas.png'), null)
  assert.equal(getFlatPublicFallback('/assets/aistudio/foo.png'), null)
  assert.equal(getFlatPublicFallback(''), null)
  assert.equal(getFlatPublicFallback(undefined), null)
})

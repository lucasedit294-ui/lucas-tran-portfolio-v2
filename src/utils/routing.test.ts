import test from 'node:test'
import assert from 'node:assert/strict'
import { buildHashUrl, getPageSeoMeta, parseHashRoute } from './routing'

test('parseHashRoute parses root, section pages, aliases, and deep-link slugs', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'home', slug: null })
  assert.deepEqual(parseHashRoute('#/'), { page: 'home', slug: null })
  assert.deepEqual(parseHashRoute('#/works/dtap-pmc-live-album'), {
    page: 'works',
    slug: 'dtap-pmc-live-album',
  })
  assert.deepEqual(parseHashRoute('#/photo/editorial-shoot-01?ref=zalo'), {
    page: 'photo',
    slug: 'editorial-shoot-01',
  })
  assert.deepEqual(parseHashRoute('#/articles/color-grading-101'), {
    page: 'articles',
    slug: 'color-grading-101',
  })
  assert.deepEqual(parseHashRoute('#/lucasteam'), { page: 'team', slug: null })
  assert.deepEqual(parseHashRoute('#/unknown-route'), { page: 'home', slug: null })
})

test('buildHashUrl constructs canonical hash routes with optional encoded slugs', () => {
  assert.equal(buildHashUrl('home'), '#/')
  assert.equal(buildHashUrl('contact'), '#/contact')
  assert.equal(buildHashUrl('works', 'tvc-gieo-que-chuk-chuk'), '#/works/tvc-gieo-que-chuk-chuk')
  assert.equal(buildHashUrl('photo', 'album 01'), '#/photo/album%2001')
  assert.equal(buildHashUrl('home', 'dtap-pmc-live-album'), '#/works/dtap-pmc-live-album')
})

test('getPageSeoMeta generates branded titles and descriptions per page and language', () => {
  const homeVi = getPageSeoMeta('home', 'vi')
  assert.match(homeVi.title, /Lucas Tran/)
  assert.ok(homeVi.description.length >= 80)

  const contactEn = getPageSeoMeta('contact', 'en')
  assert.match(contactEn.title, /Contact/i)

  const detail = getPageSeoMeta('works', 'vi', 'Chuk Chuk — Gieo Quẻ')
  assert.equal(detail.title, 'Chuk Chuk — Gieo Quẻ — Lucas Tran')
})

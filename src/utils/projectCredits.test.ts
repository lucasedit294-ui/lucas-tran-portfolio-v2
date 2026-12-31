import test from 'node:test'
import assert from 'node:assert/strict'
import { SELECTED_WORKS } from '../data/projects'
import { getProjectCreditSheet, mapProjectToBriefPrefill } from './projectCredits'

test('getProjectCreditSheet provides structured VI & EN agency credits for all 42 works', () => {
  assert.ok(SELECTED_WORKS.length > 0)
  for (const work of SELECTED_WORKS) {
    const sheet = getProjectCreditSheet(work)
    assert.ok(sheet.role.vi.length > 3, `missing VI role for ${work.id}`)
    assert.ok(sheet.role.en.length > 3, `missing EN role for ${work.id}`)
    assert.ok(sheet.deliverables.vi.length > 3, `missing deliverables for ${work.id}`)
    assert.ok(sheet.pipeline.en.length > 3, `missing pipeline for ${work.id}`)
  }

  const flagship = SELECTED_WORKS.find((w) => w.id === 'dtap-pmc-live-album')
  assert.ok(flagship)
  const flagshipSheet = getProjectCreditSheet(flagship)
  assert.match(flagshipSheet.deliverables.en, /4 Full Live Performance/)
})

test('mapProjectToBriefPrefill maps categories to matching deliverables and contextual notes', () => {
  const tvc = SELECTED_WORKS.find((w) => w.id === 'tvc-gieo-que-chuk-chuk')
  const event = SELECTED_WORKS.find((w) => w.id === 'space-date-3-school-fest')
  const shortClip = SELECTED_WORKS.find((w) => /short clip/i.test(w.category))
  assert.ok(tvc && event && shortClip)

  const tvcPrefill = mapProjectToBriefPrefill(tvc)
  assert.equal(tvcPrefill.deliverableVi, 'TVC / Viral Video')
  assert.equal(tvcPrefill.budgetM, 80)
  assert.match(tvcPrefill.noteVi, /Chuk Chuk/)

  const eventPrefill = mapProjectToBriefPrefill(event)
  assert.equal(eventPrefill.deliverableVi, 'Event Highlight')
  assert.equal(eventPrefill.budgetM, 35)

  const shortPrefill = mapProjectToBriefPrefill(shortClip)
  assert.equal(shortPrefill.deliverableEn, 'Short-form (TikTok/Reels)')
  assert.equal(shortPrefill.budgetM, 20)
})

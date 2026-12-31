import test from 'node:test'
import assert from 'node:assert/strict'
import { buildBriefSubject, buildBriefText, validateBriefPayload } from './briefFormat'

test('validateBriefPayload flags empty required fields and accepts valid input', () => {
  const invalid = validateBriefPayload({
    name: '   ',
    brand: '',
    contact: '',
    deliverables: ['TVC / Viral Video'],
    budgetM: 35,
    consultBudget: false,
    note: '',
    lang: 'vi',
  })
  assert.equal(invalid.valid, false)
  assert.deepEqual(invalid.missingFields, ['name', 'contact'])

  const valid = validateBriefPayload({
    name: 'Minh Anh',
    brand: 'Masan',
    contact: '0909123456',
    deliverables: ['TVC / Viral Video'],
    budgetM: 120,
    consultBudget: false,
    note: 'TVC 30s cuối tháng',
    lang: 'vi',
  })
  assert.equal(valid.valid, true)
  assert.deepEqual(valid.missingFields, [])
})

test('buildBriefSubject and buildBriefText format VI and EN briefs cleanly for Zalo/Email', () => {
  const payload = {
    name: 'Minh Anh',
    brand: 'Chuk Chuk',
    contact: '0909123456',
    deliverables: ['TVC / Viral Video', 'Short-form (TikTok/Reels)'],
    budgetM: 120,
    consultBudget: false,
    note: 'Quay trong tuần sau',
    lang: 'vi' as const,
  }

  assert.equal(
    buildBriefSubject(payload),
    '[PROJECT BRIEF] Chuk Chuk — TVC / Viral Video, Short-form (TikTok/Reels)'
  )
  const textVi = buildBriefText(payload)
  assert.match(textVi, /Họ tên: Minh Anh/)
  assert.match(textVi, /Ngân sách dự kiến: 120M VND/)
  assert.match(textVi, /Quay trong tuần sau/)

  const textEn = buildBriefText({ ...payload, consultBudget: true, lang: 'en' })
  assert.match(textEn, /Name: Minh Anh/)
  assert.match(textEn, /Estimated Budget: Let’s discuss/)
})

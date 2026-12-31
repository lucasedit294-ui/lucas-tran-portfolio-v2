import test from 'node:test'
import assert from 'node:assert/strict'
import {
  BUDGET_MAX_M,
  BUDGET_MIN_M,
  clampBudgetM,
  formatBudgetAmount,
  formatBudgetForEmail,
  getBudgetPercent,
  getBudgetTierLabel,
} from './budgetScale'

test('clampBudgetM bounds and snaps values to 5M increments', () => {
  assert.equal(clampBudgetM(0), BUDGET_MIN_M)
  assert.equal(clampBudgetM(999), BUDGET_MAX_M)
  assert.equal(clampBudgetM(37), 35)
  assert.equal(clampBudgetM(38), 40)
})

test('getBudgetPercent computes exact endpoints and monotonic progression', () => {
  assert.equal(getBudgetPercent(BUDGET_MIN_M), 0)
  assert.equal(getBudgetPercent(BUDGET_MAX_M), 100)
  assert.ok(getBudgetPercent(50) > getBudgetPercent(35))
  assert.ok(getBudgetPercent(150) > getBudgetPercent(100))
})

test('formatBudgetAmount formats VI and EN ranges including max cap', () => {
  assert.equal(formatBudgetAmount(10, 'vi'), '10M VND')
  assert.equal(formatBudgetAmount(35, 'vi'), '35M VND')
  assert.equal(formatBudgetAmount(200, 'vi'), '200M+ VND')

  assert.equal(formatBudgetAmount(10, 'en'), '$400')
  assert.equal(formatBudgetAmount(50, 'en'), '$2K')
  assert.equal(formatBudgetAmount(200, 'en'), '$8K+')
})

test('tier labels and email strings reflect slider value and consult toggle', () => {
  assert.match(getBudgetTierLabel(15, 'vi'), /< 20M/)
  assert.match(getBudgetTierLabel(35, 'vi'), /20M – 50M/)
  assert.match(getBudgetTierLabel(100, 'vi'), /50M – 150M/)
  assert.match(getBudgetTierLabel(180, 'vi'), /150M\+/)

  assert.equal(formatBudgetForEmail(35, true, 'vi'), 'Cần tư vấn')
  assert.equal(formatBudgetForEmail(35, true, 'en'), 'Let’s discuss')
  assert.match(formatBudgetForEmail(50, false, 'vi'), /^50M VND \(20M – 50M/)
})

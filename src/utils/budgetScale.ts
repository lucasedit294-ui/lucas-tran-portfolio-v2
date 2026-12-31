export type BudgetLang = 'vi' | 'en'

export const BUDGET_MIN_M = 10
export const BUDGET_MAX_M = 200
export const BUDGET_STEP_M = 5
export const BUDGET_DEFAULT_M = 35

export interface BudgetMilestone {
  valueM: number
  label: Record<BudgetLang, string>
}

export const BUDGET_MILESTONES: BudgetMilestone[] = [
  { valueM: 10, label: { vi: '10M', en: '$400' } },
  { valueM: 50, label: { vi: '50M', en: '$2K' } },
  { valueM: 100, label: { vi: '100M', en: '$4K' } },
  { valueM: 150, label: { vi: '150M', en: '$6K' } },
  { valueM: 200, label: { vi: '200M+', en: '$8K+' } },
]

export function clampBudgetM(valueM: number): number {
  if (!Number.isFinite(valueM)) return BUDGET_DEFAULT_M
  const clamped = Math.min(BUDGET_MAX_M, Math.max(BUDGET_MIN_M, valueM))
  const stepped =
    Math.round((clamped - BUDGET_MIN_M) / BUDGET_STEP_M) * BUDGET_STEP_M + BUDGET_MIN_M
  return Math.min(BUDGET_MAX_M, Math.max(BUDGET_MIN_M, stepped))
}

export function getBudgetPercent(valueM: number): number {
  const safe = clampBudgetM(valueM)
  return ((safe - BUDGET_MIN_M) / (BUDGET_MAX_M - BUDGET_MIN_M)) * 100
}

export function formatBudgetAmount(valueM: number, lang: BudgetLang): string {
  const safe = clampBudgetM(valueM)
  if (lang === 'vi') {
    return safe >= BUDGET_MAX_M ? `${BUDGET_MAX_M}M+ VND` : `${safe}M VND`
  }
  const usd = Math.round((safe / 25) * 1000)
  if (safe >= BUDGET_MAX_M) return '$8K+'
  if (usd < 1000) return `$${usd}`
  const k = usd / 1000
  const formattedK = Number.isInteger(k) ? `${k}` : k.toFixed(1)
  return `$${formattedK}K`
}

export function getBudgetTierLabel(valueM: number, lang: BudgetLang): string {
  const safe = clampBudgetM(valueM)
  if (lang === 'vi') {
    if (safe < 20) return '< 20M · Short-form / Recap'
    if (safe <= 50) return '20M – 50M · Viral / Event'
    if (safe <= 150) return '50M – 150M · TVC / Brand Film'
    return '150M+ · Production Quy Mô Lớn'
  }
  if (safe < 20) return '< $1K · Short-form / Recap'
  if (safe <= 50) return '$1K – $2K · Viral / Event'
  if (safe <= 150) return '$2K – $6K · TVC / Brand Film'
  return '$6K+ · Full-scale Production'
}

export function formatBudgetForEmail(
  valueM: number,
  consult: boolean,
  lang: BudgetLang
): string {
  if (consult) {
    return lang === 'vi' ? 'Cần tư vấn' : 'Let’s discuss'
  }
  return `${formatBudgetAmount(valueM, lang)} (${getBudgetTierLabel(valueM, lang)})`
}

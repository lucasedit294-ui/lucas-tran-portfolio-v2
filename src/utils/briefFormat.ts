import { formatBudgetForEmail, type BudgetLang } from './budgetScale'

export interface BriefPayload {
  name: string
  brand: string
  contact: string
  deliverables: string[]
  budgetM: number
  consultBudget: boolean
  note: string
  lang: BudgetLang
}

export interface BriefValidationResult {
  valid: boolean
  missingFields: ('name' | 'contact')[]
}

export function validateBriefPayload(payload: BriefPayload): BriefValidationResult {
  const missingFields: ('name' | 'contact')[] = []
  if (!payload.name.trim()) missingFields.push('name')
  if (!payload.contact.trim()) missingFields.push('contact')
  return {
    valid: missingFields.length === 0,
    missingFields,
  }
}

export function buildBriefSubject(payload: BriefPayload): string {
  const who = payload.brand.trim() || payload.name.trim() || 'New Inquiry'
  const scope = payload.deliverables.length > 0 ? payload.deliverables.join(', ') : 'Production'
  return `[PROJECT BRIEF] ${who} — ${scope}`
}

export function buildBriefText(payload: BriefPayload): string {
  const budgetLabel = formatBudgetForEmail(
    payload.budgetM,
    payload.consultBudget,
    payload.lang
  )
  const deliverablesText =
    payload.deliverables.length > 0 ? payload.deliverables.join(', ') : '-'

  if (payload.lang === 'vi') {
    return [
      '=== PROJECT BRIEF · LUCAS TRAN PRODUCTIONS ===',
      `Họ tên: ${payload.name.trim() || '-'}`,
      `Thương hiệu / Agency: ${payload.brand.trim() || '-'}`,
      `Liên hệ (SĐT / Email): ${payload.contact.trim() || '-'}`,
      `Hạng mục: ${deliverablesText}`,
      `Ngân sách dự kiến: ${budgetLabel}`,
      '',
      'Mô tả ngắn & Timeline:',
      payload.note.trim() || '-',
    ].join('\n')
  }

  return [
    '=== PROJECT BRIEF · LUCAS TRAN PRODUCTIONS ===',
    `Name: ${payload.name.trim() || '-'}`,
    `Brand / Agency: ${payload.brand.trim() || '-'}`,
    `Email / Phone: ${payload.contact.trim() || '-'}`,
    `Deliverables: ${deliverablesText}`,
    `Estimated Budget: ${budgetLabel}`,
    '',
    'Notes / Timeline:',
    payload.note.trim() || '-',
  ].join('\n')
}

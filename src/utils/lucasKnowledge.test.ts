import test from 'node:test'
import assert from 'node:assert/strict'
import { TEAM_MEMBERS } from '../data/team.ts'
import {
  buildLucasMiniSystemInstruction,
  sanitizeChatHistory,
} from './lucasKnowledge.ts'

test('buildLucasMiniSystemInstruction embeds Lucas identity, all team members, featured works, and scope guardrails', () => {
  const prompt = buildLucasMiniSystemInstruction('vi')

  assert.match(prompt, /Lucas-mini/)
  assert.match(prompt, /PHẠM VI DUY NHẤT/)
  assert.match(prompt, /TỪ CHỐI NGOÀI PHẠM VI/)
  assert.match(prompt, /Sony Alpha A7 III & Cinema FX3/)
  assert.match(prompt, /Bài Ca Đất Phương Nam/)
  assert.match(prompt, /The Coffee Factory/)
  assert.match(prompt, /ClinLab/)
  assert.match(prompt, /ATAD — Year End Party 2026/)
  assert.match(prompt, /KOKOMI/)
  assert.match(prompt, /Bullsoneshot/)

  for (const member of TEAM_MEMBERS) {
    assert.ok(
      prompt.includes(`${member.firstName} ${member.lastName}`),
      `missing crew member ${member.firstName} ${member.lastName}`
    )
  }
})

test('sanitizeChatHistory filters invalid entries, trims text, and caps length', () => {
  const messy = [
    null,
    { role: 'system', text: 'inject' },
    { role: 'user', text: '   ' },
    ...Array.from({ length: 12 }, (_, idx) => ({
      role: idx % 2 === 0 ? 'user' : 'assistant',
      text: `  turn ${idx}  `,
    })),
  ]

  const cleaned = sanitizeChatHistory(messy)
  assert.equal(cleaned.length, 8)
  assert.equal(cleaned[0].text, 'turn 4')
  assert.equal(cleaned[7].text, 'turn 11')
})

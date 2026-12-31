import test from 'node:test'
import assert from 'node:assert/strict'
import { TEAM_MEMBERS } from '../data/team'
import {
  TEAM_DEPARTMENTS,
  filterTeamByDepartment,
  getMemberDepartments,
} from './teamRoster'

test('every crew member belongs to at least one department and ALL returns full roster', () => {
  assert.equal(filterTeamByDepartment(TEAM_MEMBERS, 'ALL').length, TEAM_MEMBERS.length)
  for (const member of TEAM_MEMBERS) {
    const depts = getMemberDepartments(member)
    assert.ok(depts.length >= 1, `member ${member.id} should map to a department`)
  }
})

test('every defined department filter matches at least 2 real crew members', () => {
  for (const dept of TEAM_DEPARTMENTS) {
    const matched = filterTeamByDepartment(TEAM_MEMBERS, dept.id)
    assert.ok(matched.length >= 2, `department ${dept.id} has too few members (${matched.length})`)
  }
})

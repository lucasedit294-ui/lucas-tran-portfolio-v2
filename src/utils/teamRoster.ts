import type { TeamMember } from '../data/team'

export type TeamDepartmentId =
  | 'ALL'
  | 'DIRECTION_DOP'
  | 'POST_EDIT'
  | 'PHOTO_LIVE'
  | 'DESIGN_WEB'

export interface TeamDepartmentFilter {
  id: TeamDepartmentId
  label: { vi: string; en: string }
}

export const TEAM_DEPARTMENTS: TeamDepartmentFilter[] = [
  { id: 'ALL', label: { vi: 'TẤT CẢ EKIP', en: 'FULL ROSTER' } },
  { id: 'DIRECTION_DOP', label: { vi: 'ĐẠO DIỄN & DOP', en: 'DIRECTING & DOP' } },
  { id: 'POST_EDIT', label: { vi: 'HẬU KỲ & EDIT', en: 'POST & EDIT' } },
  { id: 'PHOTO_LIVE', label: { vi: 'PHOTO & LIVESTREAM', en: 'PHOTO & LIVE' } },
  { id: 'DESIGN_WEB', label: { vi: 'VISUAL & WEB', en: 'DESIGN & WEB' } },
]

export function getMemberDepartments(member: TeamMember): Exclude<TeamDepartmentId, 'ALL'>[] {
  const role = member.role.en.toUpperCase()
  const result = new Set<Exclude<TeamDepartmentId, 'ALL'>>()

  if (/(DIRECTOR|DOP|CINEMATOGRAPHER|GAFFER|LIGHTING|PRODUCER)/.test(role) && !/LIVESTREAM PRODUCER/.test(role)) {
    result.add('DIRECTION_DOP')
  }
  if (/(EDITOR|POST-PRODUCTION)/.test(role)) {
    result.add('POST_EDIT')
  }
  if (/(PHOTOGRAPHER|VIDEOGRAPHER|LIVESTREAM)/.test(role)) {
    result.add('PHOTO_LIVE')
  }
  if (/(DESIGNER|VISUAL ARTIST|TYPOGRAPHY|WEB)/.test(role)) {
    result.add('DESIGN_WEB')
  }

  if (result.size === 0) {
    result.add('DIRECTION_DOP')
  }

  return Array.from(result)
}

export function filterTeamByDepartment(
  members: TeamMember[],
  department: TeamDepartmentId
): TeamMember[] {
  if (department === 'ALL') return members
  return members.filter((m) => getMemberDepartments(m).includes(department))
}

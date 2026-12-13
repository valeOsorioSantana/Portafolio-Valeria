export type SoftSkillId =
  | 'problemSolving'
  | 'communication'
  | 'teamwork'
  | 'learning'
  | 'adaptability'
  | 'ownership'
  | 'analytical'
  | 'proactivity'

export interface SoftSkill {
  id: SoftSkillId
  /** 0–1: autoevaluación de Valeria (el radar se dibuja a partir de estos valores). */
  value: number
}

export const SOFT_SKILLS: readonly SoftSkill[] = [
  { id: 'problemSolving', value: 0.86 },
  { id: 'communication', value: 0.8 },
  { id: 'teamwork', value: 0.84 },
  { id: 'learning', value: 0.92 },
  { id: 'adaptability', value: 0.85 },
  { id: 'ownership', value: 0.9 },
  { id: 'analytical', value: 0.9 },
  { id: 'proactivity', value: 0.87 },
]

export const EXPERIENCE_IDS = [
  'mad',
  'aquicreamos',
  'study',
  'xisti',
  'darkhusky',
  'ticketlite',
  'sena',
] as const
export type ExperienceId = (typeof EXPERIENCE_IDS)[number]

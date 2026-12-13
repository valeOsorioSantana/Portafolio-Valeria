export type StackIcon = 'layers' | 'database' | 'cloud'

export interface StackGroup {
  id: 'frontend' | 'backend' | 'devops'
  icon: StackIcon
  chips: string[]
}

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    id: 'frontend',
    icon: 'layers',
    chips: [
      'React',
      'TypeScript',
      'Vite',
      'Astro',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'JavaScript',
      'TanStack Query',
    ],
  },
  {
    id: 'backend',
    icon: 'database',
    chips: [
      'Java',
      'Spring Boot',
      'Node.js',
      'Express',
      'Python',
      'FastAPI',
      'Django',
      'APIs REST',
      'Arq. hexagonal',
      'WebSockets',
      'JWT',
      'OAuth2',
    ],
  },
  {
    id: 'devops',
    icon: 'cloud',
    chips: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
      'Nginx',
      'Git & GitHub',
      'GitHub Actions',
      'Cloudflare Pages',
      'Render',
      'Jest',
      'pytest',
      'Mockito',
      'Swagger',
      'Postman',
    ],
  },
]

export type ProjectCategory = 'backend' | 'frontend' | 'fullstack' | 'arq'
/** Captura real del proyecto (public/images/gallery). `focus` = object-position al recortar. */
export interface Shot {
  src: string
  focus?: string
}
export type BentoLayout = 'feature' | 'wide' | 'normal' | 'banner'

export interface Project {
  id: 'aquicreamos' | 'xisti' | 'ticketlite' | 'darkhusky' | 'mad'
  category: ProjectCategory
  layout: BentoLayout
  stack: string[]
  /** Capturas; los textos están en projects.json → items.<id>.shots (mismo orden). */
  shots: Shot[]
  links?: { repo?: string; repoBack?: string; repoFront?: string; demo?: string }
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'aquicreamos',
    category: 'backend',
    layout: 'feature',
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'React',
      'Astro',
      'RabbitMQ',
      'Docker',
      'nginx',
      'OAuth2/PKCE',
    ],
    shots: [
      { src: '/images/gallery/aquicreamos.png', focus: '25% 0%' },
      { src: '/images/gallery/pixel.png' },
    ],
    links: { demo: 'https://aquicreamos.com/' },
  },
  {
    id: 'xisti',
    category: 'backend',
    layout: 'wide',
    stack: ['Node.js', 'TypeScript', 'Express', 'MongoDB', 'Redis', 'WebSockets', 'Docker', 'Jest'],
    shots: [{ src: '/images/gallery/xisti.png', focus: '20% 0%' }],
  },
  {
    id: 'ticketlite',
    category: 'fullstack',
    layout: 'normal',
    stack: ['Java', 'Spring Boot', 'PostGIS', 'JWT', 'JavaScript'],
    shots: [{ src: '/images/gallery/ticketlite.png' }],
    links: {
      repoBack: 'https://github.com/valeOsorioSantana/Ticket-Backend',
      repoFront: 'https://github.com/valeOsorioSantana/FrontTicketsProyect',
    },
  },
  {
    id: 'darkhusky',
    category: 'arq',
    layout: 'normal',
    stack: ['Java', 'Spring Boot', 'Arq. hexagonal', 'JWT', 'PostgreSQL'],
    shots: [{ src: '/images/gallery/darkhusky.png', focus: '50% 30%' }],
  },
  {
    id: 'mad',
    category: 'frontend',
    layout: 'banner',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Radix UI',
      'Docker',
      'GitHub Actions',
      'Cloudflare Pages',
    ],
    shots: [{ src: '/images/gallery/Mad.png', focus: '50% 0%' }],
    links: {
      repo: 'https://github.com/valeOsorioSantana/Mad-Soluciones-Electricas-Proyect',
      demo: 'https://mad-soluciones-electricas1.pages.dev',
    },
  },
] as const

export type FilterId = 'all' | ProjectCategory
export const FILTERS: readonly FilterId[] = ['all', 'backend', 'frontend', 'fullstack', 'arq']

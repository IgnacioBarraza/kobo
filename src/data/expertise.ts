import type {
  ExpertiseStackItemInterface,
  FocusAreaInterface
} from '@components/shared/interfaces'

export const CoreStack: ExpertiseStackItemInterface[] = [
  {
    index: '01',
    name: 'TypeScript'
  },
  {
    index: '02',
    name: 'Node.js'
  },
  {
    index: '03',
    name: 'PostgreSQL'
  },
  {
    index: '04',
    name: 'Express.js'
  },
  {
    index: '05',
    name: 'Nest.js'
  },
  {
    index: '06',
    name: 'Angular'
  }
]

export const FocusAreas: FocusAreaInterface[] = [
  {
    identifier: {
      index: '01',
      name: 'Backend Engineering'
    },
    desc: 'Designing reliable server-side systems, APIs, and data-driven applications.',
    stack: [
      'Node.js',
      'Typescript',
      'Express',
      'PostgreSQL',
      'TypeORM',
      'Nest.js'
    ]
  },
  {
    identifier: {
      index: '02',
      name: 'Frontend Engineering'
    },
    desc: 'Building maintainable interfaces and thoughtful digital experiences.',
    stack: [
      'Angular',
      'React',
      'Astro',
      'Typescript',
      'Bootstrap',
      'TailwindCSS'
    ]
  },
  {
    identifier: {
      index: '03',
      name: 'Software Architecture'
    },
    desc: 'Structuring software around modularity, maintainability, and clear boundaries.',
    stack: [
      'Hexagonal Architecture',
      'Clean Architecture',
      'Modular Systems',
      'REST APIs'
    ]
  },
  {
    identifier: {
      index: '04',
      name: 'Infrastructure & Tooling'
    },
    desc: 'Managing application infrastructure, deployments, and developer environments.',
    stack: ['Docker', 'Linux', 'AWS S3', 'Cloudflare', 'CI/CD']
  }
]

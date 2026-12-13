import type {
  ExpertiseStackItemInterface,
  FocusAreaInterface,
  LinkInterface,
  PrinciplesInterface
} from '@components/shared/interfaces'
import { string } from 'astro:schema'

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

export const ComplementaryTools = [
  {
    name: 'Applications Tools',
    tools: ['TypeORM', 'Astro']
  },
  {
    name: 'Infrastructure & environments',
    tools: ['Docker', 'Linux', 'AWS S3', 'Cloudflare']
  },
  {
    name: 'Languages & Frameworks',
    tools: ['Python', 'Java', 'Spring Boot']
  }
]

export const EngineeringPhilosophy: PrinciplesInterface[] = [
  {
    item: '01 /',
    name: 'Clarity',
    description:
      'Make complex systems understandable through clear names, explicit boundaries, and readable code.',
    divider: false
  },
  {
    item: '02 /',
    name: 'Craftsmanship',
    description:
      'Build with intention, from the shape of the domain to the details of an interface.',
    divider: false
  },
  {
    item: '03 /',
    name: 'Maintainability',
    description:
      'Favor modular structures and well-understood tools that make future changes easier to reason about.',
    divider: false
  },
  {
    item: '04 /',
    name: 'Continuous improvement',
    description:
      'Keep learning, revisit decisions, and refine the work in small, deliberate steps.',
    divider: false
  }
]

export const MoreExpertiseLink: LinkInterface = {
  label: 'See the work',
  href: '/projects',
  type: 'internal'
}

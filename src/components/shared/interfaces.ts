import type { icons } from '@lucide/astro'
import type { CustomIconName } from '@components/icons/custom-icons'

export type IconName = keyof typeof icons | CustomIconName

export interface LinkInterface {
  href: string
  label: string
  type: 'internal' | 'external' | 'external quiet'
}

export interface SectionHeaderInterface {
  label: string
  title?: string
  action?: LinkInterface
  className?: string
}

export interface CurrentlyInterface {
  label: string
  values: string[]
}

export interface ExperienceEntryInterface {
  period: string
  role: string
  company: string
  desc?: string
  stack?: string[]
}

export interface PrinciplesInterface {
  item: string
  name: string
  description: string
  divider: boolean
}

export interface ProjectRowInterface {
  name: string
  kind: string
  stack: string[]
  year: string
  slug: string
}

export interface ProjectsInterface extends ProjectRowInterface {
  general_stack: string[]
  featured: boolean
  status: string
  overview: string
  problem: string[]
  approach: string[]
  implementation: string[]
  outcome: string[]
  role: string
  github: string
  demo: string
}

export interface NavLinkInterface {
  link: LinkInterface
  currentPath: string
}

export interface CopyEmailInterface {
  label: string
  email: string
  copiedLabel: string
}

export interface IconButtonInterface {
  icon: IconName
  size: number
}

export interface BreadcrumbInterface {
  className?: string
  links: LinkInterface[]
  homeLabel?: string
}

export interface BlockListItemInterface {
  definition?: DefinitionInterface[]
  list?: string[]
  paragraph?: string
  type: 'paragraph' | 'list' | 'definition' | 'list terminal'
}

interface DefinitionInterface {
  concept: string
  desc: string
}

export interface BlockInterface extends BlockListItemInterface {
  label: string
}

export interface ProjectNavLinkInterface {
  direction: 'prev' | 'next'
  project: string
  slug: string
}

export interface ProjectActionInterface {
  icon: IconName
  link: LinkInterface
  className: string
}

export interface KbdInterface {
  type: 'default' | 'escape'
}

export interface PaletteItemInterface {
  item: string
  slug: string
  icon: boolean
  downloadCv: boolean
  copyEmail?: boolean
}

export interface ExpertiseStackItemInterface {
  index: string
  name: string
}

export interface FocusAreaInterface {
  identifier: ExpertiseStackItemInterface
  desc: string
  stack: string[]
}

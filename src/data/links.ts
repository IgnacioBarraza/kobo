import type { LinkInterface, PaletteItemInterface } from '@interface'
import { Site } from './kobo'

export const MediaLinks: LinkInterface[] = [
  {
    label: 'LinkedIn',
    href: Site.linkedin
  },
  {
    label: 'GitHub',
    href: Site.github
  }
]

export const NavLinks: LinkInterface[] = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Expertise', href: '/expertise/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' }
]

export const CommandNavLinks: PaletteItemInterface[] = [
  {
    item: 'Home',
    slug: '/',
    icon: false,
    downloadCv: false
  },
  {
    item: 'Projects',
    slug: '/projects',
    icon: false,
    downloadCv: false
  },
  {
    item: 'Experience',
    slug: '/experience',
    icon: false,
    downloadCv: false
  },
  {
    item: 'Expertise',
    slug: '/expertise',
    icon: false,
    downloadCv: false
  },
  {
    item: 'About',
    slug: '/about',
    icon: false,
    downloadCv: false
  },
  {
    item: 'Contact',
    slug: '/contact',
    icon: false,
    downloadCv: false
  }
]

export const CommandActions: PaletteItemInterface[] = [
  {
    item: 'GitHub',
    slug: Site.github,
    icon: true,
    downloadCv: false
  },
  {
    item: 'LinkedIn',
    slug: Site.linkedin,
    icon: true,
    downloadCv: false
  },
  {
    item: 'Copy email',
    slug: 'ignacio.barraza.rioja@gmail.com',
    icon: false,
    downloadCv: false,
    copyEmail: true
  },
  {
    item: 'Download CV',
    slug: 'PDF',
    icon: false,
    downloadCv: true
  }
]

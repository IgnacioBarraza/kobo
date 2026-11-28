import GithubIcon from './GithubIcon.astro'

export const customIcons = {
  Github: GithubIcon
}

export type CustomIconName = keyof typeof customIcons

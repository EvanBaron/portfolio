import type { Theme } from '@/context/ThemeContext'
import type { ReactNode } from 'react'

export type BadgeData = {
  name: string
  label: string
}

export type Backdrop = 'sea' | 'pool'

export type Project = {
  title: string
  imageSrc: string
  description: (theme: Theme) => ReactNode
  badges: Array<BadgeData>
  meta?: ReactNode
  gallery?: Array<string>
  themedIllustration?: boolean
  backdrop?: Backdrop
  caption?: string
}

export const projects: Array<Project> = [
  {
    title: 'Kast',
    imageSrc: '/icons/kast-visual.svg',
    themedIllustration: true,
    caption: 'do you remember making this?',
    meta: 'Solo project · Nov 2025 to present - on hold, engine rewrite incoming',
    description: (theme) => (
      <>
        <a
          href="https://github.com/EvanBaron/kast"
          className={`link-primary link-primary-${theme}`}
        >
          Kast
        </a>{' '}
        is a game engine made using only the raw{' '}
        <a
          href="https://www.vulkan.org/"
          className={`link-primary link-primary-${theme}`}
        >
          Vulkan
        </a>{' '}
        Graphics API's bindings on Rust and{' '}
        <a
          href="https://github.com/rust-windowing/winit"
          className={`link-primary link-primary-${theme}`}
        >
          Winit
        </a>{' '}
        to display the window, everything else is self-made. It's currently
        paused while I focus on Outlift, a large rewrite is queued to turn it
        from a rigid prototype into an actual rendering engine.
      </>
    ),
    badges: [
      { name: 'vulkan', label: 'Vulkan' },
      { name: 'rust', label: 'Rust' },
    ],
  },
]

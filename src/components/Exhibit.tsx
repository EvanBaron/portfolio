import type { Theme } from '@/context/ThemeContext'
import type { Backdrop, Project } from '@/data/projects'
import type { ReactNode } from 'react'
import Badge from './Badge'
import FadeInSection from './FadeInSection'
import Illustration from './Illustration'
import SceneBackground from './SceneBackground'

const BACKDROPS: Record<Backdrop, string> = {
  sea: '/surreal/pier-remnant.webp',
  pool: '/surreal/pool_lanes-remnant.webp',
}

function Hanger() {
  return (
    <svg
      className="frame-hanger"
      viewBox="0 0 43 288"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="rope"
        d="M10.5 0.018C10.5 0.018 12.5 155.518 27.5 160.018C42.5 164.518 45.84 140.373 34.5 131.018C14.5 114.518 1.5 133.22 1.5 153.018C1.5 203.518 18 287.518 18 287.518"
      />
    </svg>
  )
}

type ExhibitProps = {
  project: Project
  index: number
  theme: Theme
  heading?: ReactNode
}

export default function Exhibit({
  project,
  index,
  theme,
  heading,
}: ExhibitProps) {
  const isEven = index % 2 === 1
  const backdrop = project.backdrop ?? (isEven ? 'pool' : 'sea')
  const scene = BACKDROPS[backdrop]

  return (
    <article
      className={`exhibit ${isEven ? 'exhibit-even' : 'exhibit-odd'} exhibit-${backdrop}`}
    >
      <SceneBackground src={scene} mosh />
      {heading}

      <div className="scene-wrap exhibit-grid">
        <FadeInSection className="exhibit-frame-col">
          <div className="frame">
            {backdrop === 'sea' ? (
              <Hanger />
            ) : (
              <div className="frame-easel" aria-hidden="true" />
            )}
            <div className="frame-inner">
              {project.themedIllustration ? (
                <Illustration
                  name={project.imageSrc
                    .replace(/^.*\//, '')
                    .replace(/\.svg$/, '')}
                  className="frame-illustration"
                  color={`var(--color-base-06-${theme})`}
                  role="img"
                  aria-label={`${project.title} preview`}
                />
              ) : (
                <img src={project.imageSrc} alt={`${project.title} preview`} />
              )}
            </div>
            {project.caption && (
              <span className="frame-tape">{project.caption}</span>
            )}
            <div className="frame-cast" aria-hidden="true" />
          </div>
        </FadeInSection>

        <FadeInSection delay="150ms" className="placard">
          <h3 className="placard-title">{project.title}</h3>
          {project.meta && <p className="meta">{project.meta}</p>}
          <p>{project.description(theme)}</p>

          {project.gallery && project.gallery.length > 0 && (
            <div className="placard-gallery">
              {project.gallery.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                />
              ))}
            </div>
          )}

          <div className="badges-container">
            {project.badges.map((badge) => (
              <Badge
                key={badge.name}
                name={badge.name}
                label={badge.label}
                theme={theme}
              />
            ))}
          </div>
        </FadeInSection>
      </div>
    </article>
  )
}

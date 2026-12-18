import type { Theme } from '@/context/ThemeContext'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import Badge from '../Badge'
import FadeInSection from '../FadeInSection'
import Illustration from '../Illustration'
import SceneBackground from '../SceneBackground'

export default function ExperienceSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)
  const link = `link-primary link-primary-${theme}`

  return (
    <section id="experiences" className="scene experiences" ref={ref}>
      <SceneBackground src="/surreal/corridor-nomad.webp" />

      <div className="scene-wrap experiences-grid">
        <FadeInSection className="experience-text">
          <h2 className="scene-title">
            Experience
            <span className="title-s-container">
              s
              <Illustration
                name="cross"
                className={`title-cross-icon title-cross-icon-${theme}`}
              />
            </span>
          </h2>

          <div className="experience-company">
            <Illustration name="macif" className="experience-logo" raw />
            <h3 className="placard-title">MACIF</h3>
          </div>

          <p className="meta">
            Summer Internship - Mobile App Team - Jun to Jul 2025 (8 weeks)
          </p>

          <p>
            Designed and developed a feature flagging platform for{' '}
            <a
              href="https://www.macif.fr"
              target="_blank"
              rel="noreferrer"
              className={link}
              data-mosh-text
            >
              Macif
            </a>
            . Led the project from initial prototyping (
            <a
              href="https://www.figma.com/"
              target="_blank"
              rel="noreferrer"
              className={link}
              data-mosh-text
            >
              Figma
            </a>
            ) to technical implementation (
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              React.js
            </a>
            , Node.js). Delivered a tool that enables teams to remotely schedule
            and toggle features across the website and application.
          </p>

          <div className="badges-container">
            <Badge name="typescript" label="Typescript" theme={theme} />
            <Badge name="react" label="React" theme={theme} />
          </div>
        </FadeInSection>

        <FadeInSection delay="200ms" className="experience-window">
          <div className="window-tilt">
            <div className="window-pane">
              <img
                className="window-screen"
                src="/macif-screen.png"
                alt="The MACIF feature flagging dashboard"
                loading="lazy"
              />
              <img
                className="window-casing"
                src="/surreal/window-casing-nomad.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
            </div>
          </div>
          <span className="fig">
            fig. 3 - a window in the corridor that looks into last summer
          </span>
        </FadeInSection>
      </div>
    </section>
  )
}

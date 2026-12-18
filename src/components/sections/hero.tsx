import type { Theme } from '@/context/ThemeContext'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import FadeInSection from '../FadeInSection'
import Illustration from '../Illustration'
import SceneBackground from '../SceneBackground'
import SocialLink from '../SocialLink'

export default function HeroSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)

  return (
    <section id="hero" className="scene hero" ref={ref}>
      <SceneBackground
        src="/surreal/fogroad-monolith.webp"
        alt="A foggy country road at dusk with a bare tree"
        eager
        mosh
      />
      <img
        src="/surreal/moon-disc.webp"
        alt=""
        aria-hidden="true"
        className="hero-moon"
      />
      <div className="hero-door-group">
        <span className="fig hero-fig">
          fig. 0 - a door that opens onto a different day
        </span>
        <div
          className="hero-door"
          tabIndex={0}
          role="img"
          aria-label="A lone door standing in the foggy field. Opened, it shows a bright daytime sky."
        >
          <img
            className="door-sky"
            src="/surreal/cloud_single-nomad.webp"
            alt=""
          />
          <img
            className="door-leaf"
            src="/surreal/door-leaf-monolith.webp"
            alt=""
          />
          <img
            className="door-casing"
            src="/surreal/door-casing-monolith.webp"
            alt=""
          />
        </div>
        <div className="hero-door-shadow" aria-hidden="true" />
      </div>

      <FadeInSection className="scene-wrap hero-content">
        <p className="hero-intro">Hello, I am Evan Baron, and I'm</p>
        <h1 className="hero-title">
          <span>Just a</span>
          <span>Student</span>
        </h1>

        <div className="hero-row">
          <div className="hero-bio">
            <p>
              Currently studying at{' '}
              <a
                href="https://www.epita.fr/"
                className={`link-primary link-primary-${theme}`}
              >
                EPITA
              </a>
              , I aim to become an engineer in artificial intelligence.
            </p>
            <p>
              On the side, I specialize in web development and building modern
              applications for fun.
            </p>
            <div className="social-links">
              <SocialLink
                href="mailto:evan.baron@outlook.fr"
                theme={theme}
                icon={<Illustration name="mail" className="icon" />}
              />
              <SocialLink
                href="https://github.com/EvanBaron"
                theme={theme}
                icon={<Illustration name="github" className="icon" />}
              />
              <SocialLink
                href="https://www.linkedin.com/in/evan-baron-89ba57302/"
                theme={theme}
                icon={<Illustration name="linkedin" className="icon" />}
              />
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  )
}

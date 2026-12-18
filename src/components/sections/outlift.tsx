import type { Theme } from '@/context/ThemeContext'
import { outliftBadges } from '@/data/outlift'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import Badge from '../Badge'
import FadeInSection from '../FadeInSection'
import SceneBackground from '../SceneBackground'

export default function OutliftSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)

  return (
    <section id="outlift" className="scene outlift" ref={ref}>
      <SceneBackground src="/surreal/pool_indoor-outlift.webp" />

      <div className="scene-wrap outlift-grid">
        <FadeInSection className="outlift-text">
          <h2 className="scene-title" data-mosh-text>
            Outlift
          </h2>
          <p className="meta">
            Founder & CEO, Baryonic - Building the Outlift ecosystem since
            Summer 2025
          </p>

          <p>
            <a
              href="https://outlift.app"
              className={`link-primary link-primary-${theme}`}
            >
              Outlift Workouts
            </a>{' '}
            is the main app of the Outlift ecosystem, built under{' '}
            <a
              href="https://baryonic.fr"
              className={`link-primary link-primary-${theme}`}
            >
              Baryonic SAS
            </a>
            , the company I created to grow it. It helps users track their
            workouts, build custom training plans, and optimize their
            programming with an adaptive algorithm, note that all features are
            not fully implemented yet.
          </p>

          <p>
            Alongside it sit two shared libraries (Outlift-components,
            Outlift-services) and the live Outlift-website; Outlift for coaches
            is in active development to integrate with Workouts next, with
            Outlift Nutrition and the Outlift Store planned once that foundation
            is solid.
          </p>

          <div className="badges-container">
            {outliftBadges.map((badge) => (
              <Badge
                key={badge.name}
                name={badge.name}
                label={badge.label}
                theme={theme}
              />
            ))}
          </div>

          <a
            className="scene-button"
            href="https://outlift.app"
            target="_blank"
            rel="noreferrer"
          >
            Visit outlift.app →
          </a>
        </FadeInSection>

        <FadeInSection delay="200ms" className="outlift-phones">
          <img
            className="outlift-phones-float"
            src="/outlift/hero-fan.webp"
            alt="Outlift Workouts on three phones: the home screen with today's workout, a training cycle and the progress dashboard"
          />
          <img
            className="outlift-phones-reflect"
            src="/outlift/hero-fan.webp"
            alt=""
            aria-hidden="true"
          />
          <span className="fig">
            fig. 1 - three phones hovering over the deep end
          </span>
        </FadeInSection>
      </div>
    </section>
  )
}

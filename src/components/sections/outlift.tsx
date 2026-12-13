import Badge from '../Badge'
import Illustration from '../Illustration'
import FadeInSection from '../FadeInSection'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import { outliftBadges } from '@/data/outlift'
import type { Theme } from '@/context/ThemeContext'

export default function OutliftSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)

  return (
    <section id="outlift" ref={ref}>
      <FadeInSection>
        <div className="section-title-wrapper">
          <h2 className={`section-title section-title-${theme}`}>Outlift</h2>
          <Illustration name="decoration" className={`decoration-${theme}`} />
        </div>
      </FadeInSection>

      <div className="outlift-intro">
        <FadeInSection delay="150ms" className="outlift-intro-text">
          <p className={`card-meta card-meta-${theme}`}>
            Founder & CEO, Baryonic · Building the Outlift ecosystem since
            Summer 2025
          </p>

          <p className={`text-body text-body-${theme}`}>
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

          <p className={`text-body text-body-${theme}`}>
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
        </FadeInSection>

        <FadeInSection delay="300ms" className="outlift-hero-image">
          <img
            src="/outlift/hero-fan.webp"
            alt="Outlift Workouts on three phones: the home screen with today's workout, a training cycle and the progress dashboard"
          />
        </FadeInSection>
      </div>
    </section>
  )
}

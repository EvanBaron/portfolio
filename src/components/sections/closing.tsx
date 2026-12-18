import type { Theme } from '@/context/ThemeContext'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import { Download } from 'lucide-react'
import FadeInSection from '../FadeInSection'
import Illustration from '../Illustration'
import SceneBackground from '../SceneBackground'
import SocialLink from '../SocialLink'

export default function ClosingSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)

  return (
    <section id="closing" className="scene closing" ref={ref}>
      <SceneBackground
        src="/surreal/clouds-remnant.webp"
        alt="Cumulus clouds seen from above"
        mosh
      />
      <div className="closing-stairs" aria-hidden="true">
        <img src="/surreal/spiral-remnant.webp" alt="" loading="lazy" />
      </div>

      <div className="scene-wrap">
        <FadeInSection className="closing-text">
          <h2 className="scene-title">Let's Talk</h2>
          <p>
            Currently building Outlift and always studying something new,
            genuinely happy to talk, you can reach out if you want to
            collaborate, have a role in mind, or just want to learn more about
            Outlift, chat about fitness, or rendering engines.
          </p>
          <div className="closing-actions">
            <a href="/Evan-Baron-CV.pdf" download className="scene-button">
              <Download size={18} aria-hidden="true" />
              Download Résumé
            </a>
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
          <span className="closing-ticket">
            <span>ADMIT ONE - stairway to the top floor</span>
            <span>the building closes when you leave</span>
          </span>
        </FadeInSection>
      </div>

      <footer className="site-footer">
        <div className="scene-wrap">
          <span>© 2026 Evan Baron</span>
          <span>
            Photos: CC0 and public domain via{' '}
            <a href="https://openverse.org" target="_blank" rel="noreferrer">
              Openverse
            </a>
            , recoloured with the site palettes
          </span>
        </div>
      </footer>
    </section>
  )
}

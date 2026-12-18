import type { Theme } from '@/context/ThemeContext'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import FadeInSection from '../FadeInSection'
import SceneBackground from '../SceneBackground'

export default function AboutSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)
  const link = `link-primary link-primary-${theme}`

  return (
    <section id="about" className="scene about" ref={ref}>
      <SceneBackground
        src="/surreal/fogtrees-nomad.webp"
        alt="Bare trees in a foggy field"
      />

      <div className="scene-wrap about-grid">
        <div className="portrait-col">
          <div className="portrait-easel" aria-hidden="true" />
          <FadeInSection className="portrait">
            <div className="portrait-frame">
              <img src="/profile.jpg" alt="Portrait of Evan Baron" />
            </div>
            <span className="portrait-label">
              Portrait of the student
              <br />
              oil on fog, 2026
            </span>
          </FadeInSection>
        </div>

        <FadeInSection delay="150ms" className="about-text">
          <h2 className="scene-title">About Me</h2>
          <p>
            While my academic focus is on Neural Networks and AI Engineering, I
            believe that a great model needs a great environment to run in, this
            is why I just don't stick to Python scripts. I build cross-platform
            applications with React and TypeScript to master the front-end of AI
            and how users interact with models.
          </p>
          <p>
            Simultaneously, I am diving into Rust and Vulkan to build a custom
            game engine to understand the back-end, where hardware acceleration
            and parallel computing drive modern AI performance. I’ve recently
            been able to practice by developing an{' '}
            <a
              href="https://gitlab.com/prs_c2_g4/projet-ocr"
              className={link}
              data-mosh-text
            >
              Optical Character Recognition system
            </a>{' '}
            in a team environment using only C with GTK and standard libraries.
          </p>
          <p>
            Outside of tech, you can find me at the gym. I am fascinated by the
            science of optimizing the human body, diving deep into nutrition,
            hypertrophy, strength building, and long-term health. This personal
            obsession with tracking and improving performance was what led me to
            create{' '}
            <a href="https://Outlift.app" className={link} data-mosh-text>
              Outlift
            </a>
            , it is the bridge between my love for fitness and my skills in
            development.
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}

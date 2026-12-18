import type { Theme } from '@/context/ThemeContext'
import { SKILLS } from '@/data/tech'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import FadeInSection from '../FadeInSection'
import TechCategory from '../TechCategory'

export default function TechSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)

  return (
    <section id="tech" className="scene tech" ref={ref}>
      <div className="scene-wrap">
        <FadeInSection className="tech-head">
          <h2 className="scene-title" data-mosh-text>
            Skills
          </h2>
          <span className="fig">
            plate IV - specimens collected from 2023 to 2026
          </span>
        </FadeInSection>
        <FadeInSection delay="150ms">
          <TechCategory categories={SKILLS} />
        </FadeInSection>
      </div>
    </section>
  )
}

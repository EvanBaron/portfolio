import type { Theme } from '@/context/ThemeContext'
import { projects } from '@/data/projects'
import { useSectionTheme } from '@/hooks/useSectionTheme'
import Exhibit from '../Exhibit'
import FadeInSection from '../FadeInSection'

export default function ProjectsSection({ theme }: { theme: Theme }) {
  const ref = useSectionTheme(theme)

  return (
    <section id="projects" className="scene projects" ref={ref}>
      {projects.map((project, index) => (
        <Exhibit
          key={project.title}
          project={project}
          index={index}
          theme={theme}
          heading={
            index === 0 ? (
              <FadeInSection className="scene-wrap projects-head">
                <h2 className="scene-title">Projects</h2>
                <span className="fig">
                  exhibits are hung in the order they were made
                </span>
              </FadeInSection>
            ) : undefined
          }
        />
      ))}
    </section>
  )
}

import AboutSection from '@/components/sections/about'
import ClosingSection from '@/components/sections/closing'
import ExperiencesSection from '@/components/sections/experiences'
import HeroSection from '@/components/sections/hero'
import OutliftSection from '@/components/sections/outlift'
import ProjectsSection from '@/components/sections/projects'
import TechSection from '@/components/sections/tech'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div>
      <HeroSection theme="monolith" />
      <OutliftSection theme="outlift" />
      <ProjectsSection theme="remnant" />
      <ExperiencesSection theme="nomad" />
      <TechSection theme="monolith" />
      <AboutSection theme="nomad" />
      <ClosingSection theme="remnant" />
    </div>
  )
}

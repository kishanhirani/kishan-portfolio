import { AiMcp } from './components/AiMcp.tsx'
import { AlsoMade } from './components/AlsoMade.tsx'
import { Contact } from './components/Contact.tsx'
import { Experience } from './components/Experience.tsx'
import { Hero } from './components/Hero.tsx'
import { HowIWork } from './components/HowIWork.tsx'
import { LightboxProvider } from './components/Lightbox.tsx'
import { Native } from './components/Native.tsx'
import { Nav } from './components/Nav.tsx'
import { Numbers } from './components/Numbers.tsx'
import { ProjectPanels } from './components/ProjectPanels.tsx'
import { RouteLine } from './components/RouteLine.tsx'
import { Skills } from './components/Skills.tsx'
import { Ticker } from './components/Ticker.tsx'
import { navItems } from './data/nav.ts'
import { useScrollSpy } from './hooks/useScrollSpy.ts'

const sectionIds = navItems.map((item) => item.id)

export default function App() {
  const activeId = useScrollSpy(sectionIds)

  return (
    <LightboxProvider>
      <div className="route-page">
        <RouteLine />
        <Nav activeId={activeId} />
        <main>
          <Hero />
          <Numbers />
          <Ticker />
          <ProjectPanels />
          <AlsoMade />
          <AiMcp />
          <Native />
          <Experience />
          <Skills />
          <HowIWork />
        </main>
        <Contact />
      </div>
    </LightboxProvider>
  )
}

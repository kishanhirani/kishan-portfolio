import { Hero } from './components/Hero.tsx'
import { LightboxProvider } from './components/Lightbox.tsx'
import { Nav } from './components/Nav.tsx'

export default function App() {
  return (
    <LightboxProvider>
      <Nav />
      <main>
        <Hero />
      </main>
    </LightboxProvider>
  )
}

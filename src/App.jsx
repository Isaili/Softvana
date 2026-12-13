import { lazy, Suspense } from 'react'
import About from './components/About/About.jsx'
import Hero from './components/Hero/Hero.jsx'
import MissionVision from './components/MissionVision/MissionVision.jsx'
import Stats from './components/Stats/Stats.jsx'

// Las secciones de más abajo traen motion e íconos: se descargan aparte para aligerar la carga inicial
const Services = lazy(() => import('./components/Services/Services.jsx'))
const Solutions = lazy(() => import('./components/Solutions/Solutions.jsx'))
const Sectors = lazy(() => import('./components/Sectors/Sectors.jsx'))
const Process = lazy(() => import('./components/Process/Process.jsx'))
const WhyUs = lazy(() => import('./components/WhyUs/WhyUs.jsx'))
const Testimonials = lazy(() => import('./components/Testimonials/Testimonials.jsx'))

function App() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <MissionVision />
      <Suspense fallback={<div className="services-placeholder" aria-hidden="true" />}>
        <Services />
        <Sectors />
        <Process />
        <WhyUs />
        <Solutions />
        <Testimonials />
      </Suspense>
    </>
  )
}

export default App

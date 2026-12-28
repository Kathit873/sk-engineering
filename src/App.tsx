import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PracticeSection } from './components/PracticeSection'
import { ProcessSection } from './components/ProcessSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'
import { SERVICES } from './data/skData'

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#081931]">
        <Navbar onSelectService={setSelectedServiceId} />
        <main>
          <Hero />
          <PracticeSection />
          <ServicesSection
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
          />
          <ProjectsSection />
          <ProcessSection />
        </main>
        <Footer onSelectService={setSelectedServiceId} />
      </div>
    </MotionConfig>
  )
}

export default App

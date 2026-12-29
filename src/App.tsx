import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { InfrastructureSection } from './components/InfrastructureSection'
import { Navbar } from './components/Navbar'
import { PracticeSection } from './components/PracticeSection'
import { ProcessSection } from './components/ProcessSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'
import { SiteVisitModal } from './components/SiteVisitModal'
import { SERVICES } from './data/skData'

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined)
  const [modalKey, setModalKey] = useState(0)

  const handleOpenBooking = (serviceId?: string) => {
    setBookingServiceId(serviceId || selectedServiceId)
    setModalKey((k) => k + 1)
    setBookingOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#081931]">
        <Navbar
          onSelectService={setSelectedServiceId}
          onOpenBooking={handleOpenBooking}
        />
        <main>
          <Hero onOpenBooking={() => handleOpenBooking()} />
          <PracticeSection />
          <ServicesSection
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onOpenBooking={handleOpenBooking}
          />
          <InfrastructureSection />
          <ProjectsSection />
          <ProcessSection onOpenBooking={() => handleOpenBooking()} />
        </main>
        <Footer
          onSelectService={setSelectedServiceId}
          onOpenBooking={() => handleOpenBooking()}
        />
        <FloatingWhatsApp />
        <SiteVisitModal
          key={modalKey}
          open={bookingOpen}
          preselectServiceId={bookingServiceId}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}

export default App

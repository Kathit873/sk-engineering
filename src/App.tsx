import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArchitecturalCurtain } from './components/ArchitecturalCurtain'
import { ContactBand } from './components/ContactBand'
import { DualMarquee } from './components/DualMarquee'
import { FaqSection } from './components/FaqSection'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { InfrastructureSection } from './components/InfrastructureSection'
import { Navbar } from './components/Navbar'
import { PracticeSection } from './components/PracticeSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ScrollProgress } from './components/ScrollProgress'
import { ServicesSection } from './components/ServicesSection'
import { SiteVisitModal } from './components/SiteVisitModal'
import { StudioCursor } from './components/StudioCursor'
import PerspectiveTunnelHero from './components/ui/perspective-tunnel-hero'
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
        <ArchitecturalCurtain />
        <StudioCursor />
        <Navbar
          onSelectService={setSelectedServiceId}
          onOpenBooking={handleOpenBooking}
        />
        <ScrollProgress />
        <main>
          <PerspectiveTunnelHero onOpenBooking={() => handleOpenBooking()} />
          <PracticeSection />
          <DualMarquee />
          <ServicesSection
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onOpenBooking={handleOpenBooking}
          />
          <InfrastructureSection />
          <ProjectsSection />
          <FaqSection />
          <ContactBand onOpenBooking={() => handleOpenBooking()} />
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

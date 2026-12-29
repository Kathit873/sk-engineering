import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Calendar, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { CONTACT, SERVICES, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { SkLogo } from './SkLogo'
import { WhatsAppIcon } from './WhatsAppIcon'

interface NavbarProps {
  onSelectService: (serviceId: string) => void
  onOpenBooking: (preselectServiceId?: string) => void
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectService, onOpenBooking }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const rehabServices = SERVICES.filter((s) => s.division === 'rehab')
  const newProjServices = SERVICES.filter((s) => s.division === 'new-project')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleChooseService = (serviceId: string) => {
    setDropdownOpen(false)
    setMobileOpen(false)
    onSelectService(serviceId)
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 border-b border-[#DDE3EC] ${
        scrolled ? 'shadow-[0_6px_24px_rgba(8,25,49,0.06)]' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <a href="#top" className="shrink-0 focus:outline-none" aria-label="S K Engineering home">
          <SkLogo variant="dark" compact />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          <a
            href="#practice"
            className="text-sm font-medium text-[#2A3B54] hover:text-[#0077E6] transition-colors"
          >
            Practice
          </a>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 text-sm font-medium py-2 transition-colors cursor-pointer ${
                dropdownOpen ? 'text-[#0077E6]' : 'text-[#2A3B54] hover:text-[#0077E6]'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[660px]"
                >
                  <div className="bg-white border border-[#DDE3EC] shadow-[0_24px_60px_rgba(8,25,49,0.14)]">
                    <div className="grid grid-cols-2 divide-x divide-[#DDE3EC]">
                      {/* Column 1: Structural Rehab & Repairs */}
                      <div className="p-6">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0077E6] pb-3 mb-2 border-b border-[#DDE3EC]">
                          Structural Rehab &amp; Repairs
                        </div>
                        <ul className="space-y-1">
                          {rehabServices.map((svc) => (
                            <li key={svc.id}>
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => handleChooseService(svc.id)}
                                className="w-full text-left px-2.5 py-2.5 -mx-2.5 hover:bg-[#F5F7FA] transition-colors group cursor-pointer"
                              >
                                <div className="text-[13.5px] font-medium text-[#081931] group-hover:text-[#0077E6] transition-colors">
                                  {svc.title}
                                </div>
                                <div className="text-[12px] text-[#5B6D85] mt-0.5 line-clamp-1">
                                  {svc.tagline}
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Column 2: New Project Engineering */}
                      <div className="p-6">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0077E6] pb-3 mb-2 border-b border-[#DDE3EC]">
                          New Project Engineering
                        </div>
                        <ul className="space-y-1">
                          {newProjServices.map((svc) => (
                            <li key={svc.id}>
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => handleChooseService(svc.id)}
                                className="w-full text-left px-2.5 py-2.5 -mx-2.5 hover:bg-[#F5F7FA] transition-colors group cursor-pointer"
                              >
                                <div className="text-[13.5px] font-medium text-[#081931] group-hover:text-[#0077E6] transition-colors">
                                  {svc.title}
                                </div>
                                <div className="text-[12px] text-[#5B6D85] mt-0.5 line-clamp-1">
                                  {svc.tagline}
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-6 py-3.5 bg-[#F5F7FA] border-t border-[#DDE3EC]">
                      <a
                        href="#services"
                        onClick={() => setDropdownOpen(false)}
                        className="text-xs font-semibold text-[#081931] hover:text-[#0077E6] inline-flex items-center gap-1.5 transition-colors"
                      >
                        View all eight services
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setDropdownOpen(false)}
                        className="text-xs font-semibold text-[#0077E6] hover:text-[#005EB8] inline-flex items-center gap-1.5 transition-colors"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        Contact on WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#infrastructure"
            className="text-sm font-medium text-[#2A3B54] hover:text-[#0077E6] transition-colors"
          >
            Capability
          </a>

          <a
            href="#projects"
            className="text-sm font-medium text-[#2A3B54] hover:text-[#0077E6] transition-colors"
          >
            Projects
          </a>

          <a
            href="#process"
            className="text-sm font-medium text-[#2A3B54] hover:text-[#0077E6] transition-colors"
          >
            Process
          </a>

          <a
            href="#contact"
            className="text-sm font-medium text-[#2A3B54] hover:text-[#0077E6] transition-colors"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={getCallUrl()}
            className="hidden xl:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#081931] hover:text-[#0077E6] transition-colors whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#0077E6]" />
            {CONTACT.whatsappDisplay}
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center gap-2 bg-[#081931] hover:bg-[#0077E6] text-white px-5 py-2.5 text-[13px] font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book Site Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 text-[#081931] border border-[#DDE3EC] cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with Expandable Services Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#DDE3EC]"
          >
            <div className="px-5 py-5 space-y-1 max-h-[80vh] overflow-y-auto">
              <a
                href="#practice"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base font-medium text-[#081931] border-b border-[#EEF2F7]"
              >
                Practice
              </a>

              {/* Mobile Services Accordion Dropdown */}
              <div className="border-b border-[#EEF2F7]">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full flex items-center justify-between py-3 text-base font-medium text-[#081931] cursor-pointer"
                  aria-expanded={mobileServicesOpen}
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 text-[#0077E6] transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pb-4 space-y-4"
                    >
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077E6] mb-1.5">
                          Structural Rehab &amp; Repairs
                        </div>
                        {rehabServices.map((svc) => (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => handleChooseService(svc.id)}
                            className="block w-full text-left py-2 text-sm text-[#31445E] hover:text-[#0077E6]"
                          >
                            {svc.title}
                          </button>
                        ))}
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0077E6] mb-1.5">
                          New Project Engineering
                        </div>
                        {newProjServices.map((svc) => (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => handleChooseService(svc.id)}
                            className="block w-full text-left py-2 text-sm text-[#31445E] hover:text-[#0077E6]"
                          >
                            {svc.title}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#infrastructure"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base font-medium text-[#081931] border-b border-[#EEF2F7]"
              >
                Capability
              </a>
              <a
                href="#projects"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base font-medium text-[#081931] border-b border-[#EEF2F7]"
              >
                Projects
              </a>
              <a
                href="#process"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base font-medium text-[#081931] border-b border-[#EEF2F7]"
              >
                Process
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base font-medium text-[#081931]"
              >
                Contact
              </a>

              <div className="pt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenBooking()
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#081931] hover:bg-[#0077E6] text-white py-3.5 text-sm font-medium transition-colors cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  Book Site Visit
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={getCallUrl()}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 border border-[#081931] text-[#081931] py-3 text-sm font-medium"
                  >
                    <Phone className="h-4 w-4 text-[#0077E6]" />
                    Call Now
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 text-sm font-medium"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

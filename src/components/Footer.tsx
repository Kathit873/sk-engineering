import React from 'react'
import { ArrowUp, Calendar, MapPin, Phone } from 'lucide-react'
import { CONTACT, SERVICES, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { InstagramIcon } from './InstagramIcon'
import { Magnetic } from './MotionPrimitives'
import { SkLogo } from './SkLogo'
import { WhatsAppIcon } from './WhatsAppIcon'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onSelectService: (serviceId: string) => void
  onOpenBooking: () => void
}

/**
 * Architectural dark-blue footer matching getopus's exact editorial structure:
 * Brand + Magnetic wipe CTA | Navigation & Services | Hairline Contact Table | Double-arrow Back to top
 */
export const Footer: React.FC<FooterProps> = ({ onSelectService, onOpenBooking }) => {
  const rehab = SERVICES.filter((s) => s.division === 'rehab')
  const newProj = SERVICES.filter((s) => s.division === 'new-project')

  const jumpToService = (id: string) => {
    onSelectService(id)
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/15 bg-[#081931] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#top" className="inline-block transition-transform duration-200 hover:scale-[1.02]">
              <SkLogo variant="light" />
            </a>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
              {CONTACT.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B6CBE4]">
              RCC building repairs &amp; rehabilitation, leakage solutions &amp; injection grouting, architectural civil works, waterproofing systems, PU flooring, and protective coatings.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  style={{ '--cta-wipe-bg': '#0077E6' } as React.CSSProperties}
                  className="cta-wipe inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#0077E6] cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book a Site Visit
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Navigation + Services Column */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
                Navigation
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  { label: 'Our Practice', href: '#practice' },
                  { label: 'Services', href: '#services' },
                  { label: 'Capability', href: '#infrastructure' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="editorial-link text-sm text-[#B6CBE4] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:hidden">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
                Divisions
              </p>
              <ul className="mt-5 space-y-3">
                {[...rehab, ...newProj].slice(0, 5).map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() => jumpToService(svc.id)}
                      className="editorial-link text-left text-sm text-[#B6CBE4] transition-colors hover:text-white cursor-pointer"
                    >
                      {svc.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Hairline Contact Table (exact getopus pattern) */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
              Direct Contact
            </p>
            <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
              <li className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="flex items-center gap-2 text-[#B6CBE4]">
                  <Phone className="h-3.5 w-3.5 text-[#3EA6FF]" />
                  <span>Phone</span>
                </span>
                <a
                  href={getCallUrl()}
                  className="editorial-link font-medium text-white hover:text-[#3EA6FF]"
                >
                  {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="flex items-center gap-2 text-[#B6CBE4]">
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#3EA6FF]" />
                  <span>WhatsApp</span>
                </span>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-medium text-white hover:text-[#3EA6FF]"
                >
                  Message Now
                </a>
              </li>
              <li className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="flex items-center gap-2 text-[#B6CBE4]">
                  <InstagramIcon className="h-3.5 w-3.5 text-[#3EA6FF]" />
                  <span>Instagram</span>
                </span>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-medium text-white hover:text-[#3EA6FF]"
                >
                  {CONTACT.instagramHandle}
                </a>
              </li>
              <li className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="flex items-center gap-2 text-[#B6CBE4]">
                  <MapPin className="h-3.5 w-3.5 text-[#3EA6FF]" />
                  <span>Location</span>
                </span>
                <span className="text-xs font-medium text-white/90">{CONTACT.city}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Rule + Double-Arrow Back to Top */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9BB4D3]">
            © {CURRENT_YEAR} S K Engineering ({CONTACT.siteUrl.replace('https://www.', '')}).{' '}
            {CONTACT.tagline}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 border border-white/20 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#B6CBE4] transition-colors hover:border-[#3EA6FF] hover:text-white cursor-pointer"
          >
            <span>Back to top</span>
            <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-5" />
              <ArrowUp className="absolute h-3.5 w-3.5 translate-y-5 text-[#3EA6FF] transition-transform duration-300 group-hover:translate-y-0" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

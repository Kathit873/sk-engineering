import React from 'react'
import { Calendar, Phone } from 'lucide-react'
import { CONTACT, SERVICES, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { InstagramIcon } from './InstagramIcon'
import { SkLogo } from './SkLogo'
import { WhatsAppIcon } from './WhatsAppIcon'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onSelectService: (serviceId: string) => void
  onOpenBooking: () => void
}

export const Footer: React.FC<FooterProps> = ({ onSelectService, onOpenBooking }) => {
  const rehab = SERVICES.filter((s) => s.division === 'rehab')
  const newProj = SERVICES.filter((s) => s.division === 'new-project')

  const jumpToService = (id: string) => {
    onSelectService(id)
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-[#061326] text-white pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/12">
          <div className="lg:col-span-4 space-y-5">
            <SkLogo variant="light" />
            <p className="text-sm font-medium text-white/95">
              {CONTACT.tagline}.
            </p>
            <p className="text-sm leading-relaxed text-[#A8BBD4] max-w-xs">
              Structural rehabilitation, injection grouting, waterproofing systems, PU parking flooring, and protective coatings.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={getCallUrl()}
                className="inline-flex items-center gap-2 text-sm text-white hover:text-[#3EA6FF] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#3EA6FF]" />
                {CONTACT.whatsappDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white hover:text-[#3EA6FF] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#3EA6FF]" />
                WhatsApp Chat
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white hover:text-[#3EA6FF] transition-colors"
              >
                <InstagramIcon className="h-4 w-4 text-[#3EA6FF]" />
                {CONTACT.instagramHandle}
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3EA6FF] hover:text-white transition-colors pt-1 cursor-pointer w-fit"
              >
                <Calendar className="h-4 w-4" />
                Book a Site Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3EA6FF] mb-4">
              Structural Rehab &amp; Repairs
            </div>
            <ul className="space-y-2.5">
              {rehab.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => jumpToService(s.id)}
                    className="text-left text-sm text-[#C1D0E3] hover:text-white transition-colors cursor-pointer"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3EA6FF] mb-4">
              New Project Engineering
            </div>
            <ul className="space-y-2.5">
              {newProj.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => jumpToService(s.id)}
                    className="text-left text-sm text-[#C1D0E3] hover:text-white transition-colors cursor-pointer"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3EA6FF] mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm text-[#C1D0E3]">
              <li><a href="#practice" className="hover:text-white transition-colors">Practice</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#infrastructure" className="hover:text-white transition-colors">Capability</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8095B2]">
          <p>© {CURRENT_YEAR} S K Engineering · Surat, Gujarat. All rights reserved.</p>
          <a href="#top" className="hover:text-white transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

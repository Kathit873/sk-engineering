import React from 'react'
import { getWhatsAppUrl } from '../data/skData'
import { WhatsAppIcon } from './WhatsAppIcon'

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with S K Engineering on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white h-13 px-4 rounded-full shadow-[0_8px_28px_rgba(8,25,49,0.28)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#081931] focus:ring-offset-2"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold tracking-wide whitespace-nowrap pr-0.5">
        WhatsApp Us
      </span>
    </a>
  )
}

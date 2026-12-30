import React from 'react'
import { Calendar, Phone } from 'lucide-react'
import { CONTACT, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { InstagramIcon } from './InstagramIcon'
import { Magnetic } from './MotionPrimitives'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './WhatsAppIcon'

interface ContactBandProps {
  onOpenBooking: () => void
}

export const ContactBand: React.FC<ContactBandProps> = ({ onOpenBooking }) => {
  return (
    <section id="contact" className="bg-[#0077E6] text-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <Reveal className="max-w-xl">
          <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.02em] leading-tight">
            Need a structural repair, waterproofing system, or coating quote?
          </h2>
          <p className="mt-3 text-white/90 text-base">
            Book a site inspection directly, call us on{' '}
            <a href={getCallUrl()} className="underline font-semibold hover:text-[#081931] transition-colors">
              {CONTACT.whatsappDisplay}
            </a>
            , or message us on WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={onOpenBooking}
              style={{ '--cta-wipe-bg': '#081931' } as React.CSSProperties}
              className="cta-wipe inline-flex items-center gap-2.5 bg-white text-[#081931] hover:text-white px-6 py-4 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              Book a Site Visit
            </button>
          </Magnetic>
          <Magnetic strength={0.18}>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              style={{ '--cta-wipe-bg': '#ffffff' } as React.CSSProperties}
              className="cta-wipe inline-flex items-center gap-2.5 bg-[#081931] text-white hover:text-[#081931] px-6 py-4 text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Us
            </a>
          </Magnetic>
          <a
            href={getCallUrl()}
            className="inline-flex items-center gap-2 border border-white/60 hover:border-white hover:bg-white/10 text-white px-5 py-4 text-sm font-medium transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${CONTACT.instagramHandle}`}
            className="inline-flex items-center justify-center border border-white/60 hover:border-white hover:bg-white/10 text-white h-[52px] w-[52px] transition-colors"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

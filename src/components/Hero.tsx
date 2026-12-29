import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Phone } from 'lucide-react'
import { CONTACT, HERO_IMAGE, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { WhatsAppIcon } from './WhatsAppIcon'

interface HeroProps {
  onOpenBooking: () => void
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="top" className="relative pt-20 bg-[#081931] text-white overflow-hidden">
      <div className="grid lg:grid-cols-12 min-h-[calc(100svh-80px)]">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-12 py-14 sm:py-20 bg-[#081931]">
          <div className="my-auto max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3EA6FF] mb-6"
            >
              S K Engineering
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[clamp(2.4rem,4.6vw,4rem)] text-white"
            >
              Restoring strength to concrete. Protecting what comes next.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 text-[16px] leading-[1.7] text-[#C5D4E8]"
            >
              We deliver structural rehabilitation, precision injection grouting, new-build waterproofing systems, industrial PU flooring, and protective coatings for residential, commercial, and industrial buildings.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 bg-[#0077E6] hover:bg-[#198CFF] text-white px-7 py-3.5 text-sm font-medium transition-colors cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                Book a Site Visit
              </button>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/45 hover:border-[#3EA6FF] hover:text-[#3EA6FF] pb-1 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href={getCallUrl()}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C5D4E8] hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-[#3EA6FF]" />
                {CONTACT.whatsappDisplay}
              </a>
            </motion.div>
          </div>

          {/* Grounded bottom line — zero fluff */}
          <div className="mt-14 pt-6 border-t border-white/15 grid grid-cols-2 gap-6 max-w-lg">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#3EA6FF] font-medium">
                Division 01
              </div>
              <div className="text-sm text-white mt-1 font-medium">
                Structural Rehab &amp; Repairs
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#3EA6FF] font-medium">
                Division 02
              </div>
              <div className="text-sm text-white mt-1 font-medium">
                New Project Engineering
              </div>
            </div>
          </div>
        </div>

        {/* Right Full-Height Architectural Photograph */}
        <div className="lg:col-span-6 xl:col-span-7 relative min-h-[380px] lg:min-h-full overflow-hidden bg-[#061326]">
          <img
            src={HERO_IMAGE}
            alt="Modern reinforced concrete architecture with crisp white geometry against a deep dark blue sky"
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081931]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#081931]/30 lg:via-transparent lg:to-transparent" />
        </div>
      </div>
    </section>
  )
}

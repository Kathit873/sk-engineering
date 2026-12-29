import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Calendar, Phone } from 'lucide-react'
import { CONTACT, HERO_IMAGE, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { WhatsAppIcon } from './WhatsAppIcon'

interface HeroProps {
  onOpenBooking: () => void
}

const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-20 bg-[#081931] text-white overflow-hidden"
    >
      <div className="grid lg:grid-cols-12 min-h-[calc(100svh-80px)]">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-12 py-14 sm:py-20 bg-[#081931] relative z-10">
          <div className="my-auto max-w-lg">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: EASE_ARCH }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-8 bg-[#3EA6FF]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
                S K Engineering · Surat
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_ARCH }}
              className="font-display font-semibold tracking-[-0.03em] leading-[1.05] text-[clamp(2.5rem,4.8vw,4.15rem)] text-white"
            >
              Engineering the past,{' '}
              <span className="text-[#3EA6FF]">present</span> and beyond.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_ARCH }}
              className="mt-6 text-[16px] leading-[1.7] text-[#C5D4E8]"
            >
              We deliver structural rehabilitation, precision injection grouting, new-build waterproofing systems, industrial PU flooring, and protective coatings for residential, commercial, and industrial buildings.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_ARCH }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 bg-[#0077E6] hover:bg-[#198CFF] text-white px-7 py-3.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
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

          {/* Grounded bottom line with understated scroll anchor */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-14 pt-6 border-t border-white/15 flex items-end justify-between gap-4 max-w-lg"
          >
            <div className="grid grid-cols-2 gap-6 flex-1">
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

            <a
              href="#practice"
              aria-label="Scroll to practice section"
              className="hidden sm:inline-flex items-center justify-center h-9 w-9 border border-white/25 hover:border-[#3EA6FF] text-white/75 hover:text-[#3EA6FF] transition-colors shrink-0"
            >
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-4 w-4" />
              </motion.span>
            </a>
          </motion.div>
        </div>

        {/* Right Full-Height Architectural Photograph with subtle scroll parallax & settle */}
        <div className="lg:col-span-6 xl:col-span-7 relative min-h-[380px] lg:min-h-full overflow-hidden bg-[#061326]">
          <motion.img
            src={HERO_IMAGE}
            alt="Modern reinforced concrete architecture with crisp white geometry against a deep dark blue sky"
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="async"
            initial={{ scale: 1.07, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.15, ease: EASE_ARCH }}
            style={{ y: imgY, scale: imgScale }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081931]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#081931]/32 lg:via-transparent lg:to-transparent pointer-events-none" />

          {/* Clean architectural bottom caption pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55, ease: EASE_ARCH }}
            className="hidden sm:flex items-center gap-4 absolute bottom-7 right-7 bg-[#081931]/88 backdrop-blur-sm border border-white/15 px-5 py-3 text-white"
          >
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#3EA6FF] font-semibold">
                In-House Fleet
              </div>
              <div className="text-xs text-white/90 mt-0.5">
                30,000+ sq. ft. scaffolding · BOSCH &amp; HILTI
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

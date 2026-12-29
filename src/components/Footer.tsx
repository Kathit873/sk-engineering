import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Calendar, Phone } from 'lucide-react'
import { CONTACT, SERVICES, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { InstagramIcon } from './InstagramIcon'
import { Reveal } from './Reveal'
import { SkLogo } from './SkLogo'

const CURRENT_YEAR = new Date().getFullYear()
const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface FooterProps {
  onSelectService: (serviceId: string) => void
  onOpenBooking: () => void
}

export const Footer: React.FC<FooterProps> = ({ onSelectService, onOpenBooking }) => {
  const [quickMessage, setQuickMessage] = useState('')
  const footerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })

  const wordY = useTransform(scrollYProgress, [0, 1], [60, 0])
  const wordScale = useTransform(scrollYProgress, [0, 1], [0.96, 1])

  const rehab = SERVICES.filter((s) => s.division === 'rehab')
  const newProj = SERVICES.filter((s) => s.division === 'new-project')

  const jumpToService = (id: string) => {
    onSelectService(id)
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = quickMessage.trim()
      ? `Hello S K Engineering, ${quickMessage.trim()}`
      : undefined
    window.open(getWhatsAppUrl(undefined, msg), '_blank', 'noopener,noreferrer')
    setQuickMessage('')
  }

  return (
    <footer
      ref={footerRef}
      className="bg-[#081931] pt-10 sm:pt-14 px-3 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Floating Rounded White Architectural Footer Sheet */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: EASE_ARCH }}
        className="mx-auto max-w-7xl rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-white text-[#081931] shadow-[0_-18px_60px_rgba(4,12,26,0.4)] overflow-hidden"
      >
        <div className="px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Brand + Tagline + Live Quick WhatsApp Bar */}
            <Reveal className="lg:col-span-5 space-y-6">
              <SkLogo variant="dark" />

              <div>
                <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-[2.45rem] text-[#081931]">
                  Engineering the past,{' '}
                  <span className="text-[#0077E6]">present</span> and beyond.
                </h2>
                <p className="mt-3 text-sm text-[#4A5E78] leading-relaxed max-w-sm">
                  Structural rehabilitation, waterproofing systems, and specialised engineering across Surat &amp; Gujarat.
                </p>
              </div>

              {/* Real Working Quick WhatsApp Pill */}
              <form
                onSubmit={handleQuickWhatsApp}
                className="flex items-center gap-2 max-w-md rounded-full border border-[#CFD9E6] focus-within:border-[#0077E6] bg-white p-1.5 pl-5 shadow-[0_4px_18px_rgba(8,25,49,0.04)] transition-colors"
              >
                <label htmlFor="footer-whatsapp-msg" className="sr-only">
                  Type a quick message for WhatsApp
                </label>
                <input
                  id="footer-whatsapp-msg"
                  type="text"
                  value={quickMessage}
                  onChange={(e) => setQuickMessage(e.target.value)}
                  placeholder="Message us directly on WhatsApp..."
                  className="flex-1 min-w-0 bg-transparent text-sm text-[#081931] placeholder:text-[#7E90A8] focus:outline-none py-2"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Send message on WhatsApp"
                  className="h-11 w-11 shrink-0 rounded-full bg-[#081931] hover:bg-[#0077E6] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </form>

              {/* Direct Action Row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#354861]">
                <a
                  href={getCallUrl()}
                  className="inline-flex items-center gap-1.5 hover:text-[#0077E6] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0077E6]" />
                  {CONTACT.whatsappDisplay}
                </a>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0077E6] transition-colors"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#0077E6]" />
                  {CONTACT.instagramHandle}
                </a>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-1.5 text-[#0077E6] hover:text-[#081931] font-semibold transition-colors cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book Site Visit
                </button>
              </div>
            </Reveal>

            {/* Right Column: Elevated Navigation Panel */}
            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="rounded-[1.75rem] bg-[#F7F9FC] sm:bg-white border border-[#E2E8F1] shadow-[0_20px_54px_rgba(8,25,49,0.07)] p-7 sm:p-9 lg:p-10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  <div>
                    <div className="font-display font-semibold text-sm text-[#081931] mb-4">
                      Explore
                    </div>
                    <ul className="space-y-2.5 text-[13.5px] text-[#4A5E78]">
                      {[
                        { label: 'Our Practice', href: '#practice' },
                        { label: 'Capabilities', href: '#services' },
                        { label: 'Infrastructure', href: '#infrastructure' },
                        { label: 'Real Sites', href: '#projects' },
                        { label: 'Back to Top', href: '#top' },
                      ].map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className="inline-block hover:text-[#0077E6] hover:translate-x-0.5 transition-all"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-display font-semibold text-sm text-[#081931] mb-4">
                      Rehab &amp; Repairs
                    </div>
                    <ul className="space-y-2.5 text-[13.5px] text-[#4A5E78]">
                      {rehab.map((s) => (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => jumpToService(s.id)}
                            className="text-left hover:text-[#0077E6] hover:translate-x-0.5 transition-all cursor-pointer leading-snug"
                          >
                            {s.shortTitle}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-display font-semibold text-sm text-[#081931] mb-4">
                      New Projects
                    </div>
                    <ul className="space-y-2.5 text-[13.5px] text-[#4A5E78]">
                      {newProj.map((s) => (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => jumpToService(s.id)}
                            className="text-left hover:text-[#0077E6] hover:translate-x-0.5 transition-all cursor-pointer leading-snug"
                          >
                            {s.shortTitle}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hairline Copyright Row */}
          <div className="mt-14 pt-6 border-t border-[#E6ECF3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5A6E87]">
            <p>© {CURRENT_YEAR} S K Engineering · Surat, Gujarat. All rights reserved.</p>
            <div className="inline-flex items-center gap-2 font-medium text-[#081931]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0077E6]" aria-hidden="true" />
              Built for lasting structures.
            </div>
          </div>
        </div>

        {/* Monumental Scroll-Animated Brand Wordmark */}
        <div
          className="relative select-none pointer-events-none pt-2 sm:pt-4 px-2 sm:px-6 overflow-hidden flex items-end justify-center"
          aria-hidden="true"
        >
          <motion.div
            style={{ y: wordY, scale: wordScale }}
            className="w-full text-center font-display font-extrabold tracking-[-0.045em] leading-[0.8] text-[clamp(3.6rem,13.5vw,11.8rem)] translate-y-[12%]"
          >
            <span className="bg-gradient-to-b from-[#081931] via-[#0B3570] to-[#0077E6] bg-clip-text text-transparent">
              S K <span className="text-[#0077E6]">Eng.</span>
            </span>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  )
}

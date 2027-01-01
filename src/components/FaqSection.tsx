import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { DrawRule, WordReveal } from './MotionPrimitives'

const FAQS = [
  {
    q: 'What types of buildings does S K Engineering work on?',
    a: 'We handle residential societies, independent bungalows, commercial towers, warehouses, factories, and new construction developments across Surat and Gujarat.',
  },
  {
    q: 'How do you stop recurring terrace, basement, or wall leakage?',
    a: 'We trace the root source of moisture before recommending Epoxy, PU (Polyurethane), Polymer, or cementitious injection grouting and terrace waterproofing systems — applied using high-pressure pumps and 150-bar water-jet surface cleaning.',
  },
  {
    q: 'Do you have your own scaffolding, shuttering, and anchoring equipment?',
    a: 'Yes. S K Engineering maintains an in-house stock of 30,000+ sq. ft. of scaffolding, 7,500+ sq. ft. of column and slab formwork, 600+ steel props and wooden beams, 150-bar water-jet units, and BOSCH & HILTI rebar anchoring systems for rapid mobilization.',
  },
  {
    q: 'Can you repair uneven or damaged industrial concrete floors and car parking decks?',
    a: 'Yes. We execute industrial concrete floor repair and rectification along with seamless, heavy-duty Epoxy and Polyurethane (PU) floor finishes designed for high traffic and industrial loads.',
  },
  {
    q: 'How do I book a site inspection or request a quote?',
    a: 'Click Book a Site Visit on this website to choose your preferred date and time slot and send it directly via WhatsApp, or call us directly at +91 98252 35443.',
  },
]

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20 sm:py-24 lg:py-28 border-t border-[#DDE3EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0077E6]">
              Common Questions
            </h2>
            <p className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#081931] leading-snug">
              <WordReveal
                text="Straight answers before we visit your site."
                highlightWords={['Straight']}
                highlightClassName="text-[#0077E6]"
              />
            </p>
          </div>

          <div className="lg:col-span-8">
            <DrawRule tone="light" />
            <div className="divide-y divide-[#DDE3EC] border-b border-[#DDE3EC]">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 text-left group cursor-pointer"
                    >
                      <h3
                        className={`font-display text-base sm:text-lg font-medium leading-snug transition-colors ${
                          isOpen ? 'text-[#0077E6]' : 'text-[#081931] group-hover:text-[#0077E6]'
                        }`}
                      >
                        {item.q}
                      </h3>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0077E6]' : 'text-[#6B7E96]'
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-sm sm:text-[15px] leading-[1.7] text-[#3B4E68] max-w-2xl">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

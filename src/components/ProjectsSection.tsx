import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SHOWCASE_PROJECTS, type DivisionId, getWhatsAppUrl } from '../data/skData'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './WhatsAppIcon'

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | DivisionId>('all')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const items =
    filter === 'all' ? SHOWCASE_PROJECTS : SHOWCASE_PROJECTS.filter((p) => p.category === filter)
  const active = activeIndex !== null ? items[activeIndex] ?? null : null

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % items.length))
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, items.length])

  return (
    <section id="projects" className="bg-[#081931] text-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <Reveal>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
              Selected Work &amp; Finishes
            </h2>
            <p className="mt-3 font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[clamp(2rem,4vw,3rem)] text-white">
              Real sites. Documented workmanship.
            </p>
          </Reveal>

          <div className="flex items-center gap-6">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'rehab', label: 'Rehab & Repairs' },
                { id: 'new-project', label: 'New Projects' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  setFilter(btn.id)
                  setActiveIndex(null)
                }}
                className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  filter === btn.id ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {btn.label}
                {filter === btn.id && (
                  <motion.span
                    layoutId="projectFilterUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3EA6FF]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {items.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                data-cursor="preview"
                data-cursor-label="VIEW"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveIndex(idx)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E2547]">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1152}
                    height={864}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-[#081931]/0 group-hover:bg-[#081931]/22 transition-colors duration-300" />
                  <span className="absolute top-3.5 right-3.5 h-9 w-9 bg-white text-[#081931] inline-flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="relative pt-5 border-t border-white/15 mt-5 flex-1 flex flex-col">
                  <span
                    className="absolute top-0 left-0 h-[1.5px] w-0 bg-[#3EA6FF] group-hover:w-full transition-all duration-500 ease-out"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#3EA6FF] font-medium">
                    <span>{project.tag}</span>
                    <span className="text-white/50">{project.location}</span>
                  </div>
                  <h3 className="mt-2.5 font-display font-semibold text-lg text-white group-hover:text-[#3EA6FF] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8CAE2] leading-relaxed flex-1">
                    {project.highlight}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal with Prev / Next Navigation */}
      <AnimatePresence>
        {active && activeIndex !== null && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIndex(null)}
              className="absolute inset-0 bg-[#040D1B]/88 backdrop-blur-sm"
            />
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-4xl bg-white text-[#081931] shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close project detail"
                className="absolute top-4 right-4 z-20 h-10 w-10 bg-white text-[#081931] hover:bg-[#0077E6] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#081931] overflow-hidden">
                <img
                  src={active.image}
                  alt={active.title}
                  width={1152}
                  height={864}
                  decoding="async"
                  className="h-full w-full object-contain bg-[#061326]"
                />
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                      aria-label="Previous project photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 bg-[#081931]/75 hover:bg-[#0077E6] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                      aria-label="Next project photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 bg-[#081931]/75 hover:bg-[#0077E6] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0077E6]">
                    {activeIndex + 1} / {items.length} · {active.tag} — {active.location}
                  </div>
                  <h4 className="mt-1.5 font-display font-semibold text-2xl">{active.title}</h4>
                  <p className="mt-2 text-sm text-[#42546E] max-w-xl leading-relaxed">{active.highlight}</p>
                </div>
                <a
                  href={getWhatsAppUrl(active.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 bg-[#081931] hover:bg-[#0077E6] text-white px-5 py-3 text-sm font-medium transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

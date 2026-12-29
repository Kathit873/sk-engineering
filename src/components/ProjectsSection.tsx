import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { SHOWCASE_PROJECTS, type DivisionId, getWhatsAppUrl } from '../data/skData'
import { WhatsAppIcon } from './WhatsAppIcon'

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | DivisionId>('all')
  const [active, setActive] = useState<(typeof SHOWCASE_PROJECTS)[number] | null>(null)

  const items = filter === 'all' ? SHOWCASE_PROJECTS : SHOWCASE_PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="bg-[#081931] text-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3EA6FF]">
              Selected Work &amp; Finishes
            </h2>
            <p className="mt-3 font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[clamp(2rem,4vw,3rem)] text-white">
              Crafted across concrete, coatings, and structural envelopes.
            </p>
          </div>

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
                onClick={() => setFilter(btn.id)}
                className={`py-1.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                  filter === btn.id
                    ? 'border-[#3EA6FF] text-white'
                    : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {items.map((project) => (
            <article
              key={project.id}
              onClick={() => setActive(project)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0E2547]">
                <img
                  src={project.image}
                  alt={project.title}
                  width={1152}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-5 border-t border-white/15 mt-5 flex-1 flex flex-col">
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
            </article>
          ))}
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="absolute inset-0 bg-[#040D1B]/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative z-10 w-full max-w-4xl bg-white text-[#081931] shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close project detail"
                className="absolute top-4 right-4 z-20 h-10 w-10 bg-white text-[#081931] hover:bg-[#0077E6] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="aspect-[16/10] bg-[#081931] overflow-hidden">
                <img
                  src={active.image}
                  alt={active.title}
                  width={1152}
                  height={864}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0077E6]">
                    {active.tag} — {active.location}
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

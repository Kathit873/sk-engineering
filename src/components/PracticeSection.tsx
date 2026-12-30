import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { DrawRule, WordReveal } from './MotionPrimitives'
import { Reveal } from './Reveal'

export const PracticeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  // Subtle opposing horizontal glide (inspired by itsah manifesto)
  const leftGlide = useTransform(scrollYProgress, [0, 1], [-22, 22])
  const rightGlide = useTransform(scrollYProgress, [0, 1], [22, -22])

  return (
    <section
      id="practice"
      ref={sectionRef}
      className="bg-white pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0077E6]">
              Our Practice
            </h2>
            <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#081931] leading-snug">
              <WordReveal
                text="Practical civil engineering built around longevity, not shortcuts."
                highlightWords={['longevity,']}
                highlightClassName="text-[#0077E6]"
              />
            </p>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <p className="text-lg sm:text-[21px] leading-[1.65] text-[#263850] font-normal max-w-3xl">
                Any type of structure needs periodical condition assessment and care — and this is where our role begins. S K Engineering combines careful diagnostics with material science to restore existing structures and protect new developments from day one.
              </p>
            </Reveal>

            <DrawRule tone="light" className="mt-14" delay={150} />

            <div className="pt-10 grid sm:grid-cols-3 gap-8">
              {[
                {
                  title: 'Root-Cause Diagnosis',
                  body: 'Every project begins by tracing active moisture paths, crack movement, and reinforcement condition before work starts.',
                },
                {
                  title: 'Matched Material Systems',
                  body: 'Repair mortars, injection resins, elastomeric membranes, and coatings selected specifically for each structure’s exposure.',
                },
                {
                  title: 'Clean Site Execution',
                  body: 'Disciplined surface preparation, supervised application stages, and verification testing before handover.',
                },
              ].map((item, idx) => (
                <Reveal key={item.title} delay={0.1 + idx * 0.08}>
                  <div className="group">
                    <div className="h-[2px] w-7 bg-[#0077E6] group-hover:w-12 transition-all duration-300 mb-4" />
                    <div className="font-display font-semibold text-base text-[#081931]">
                      {item.title}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5E78]">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Opposing Scroll-Scrubbed Typographic Statement */}
        <div className="mt-20 pt-10 border-t border-[#DDE3EC] select-none pointer-events-none hidden md:block">
          <motion.div
            style={{ x: leftGlide }}
            className="font-display font-bold uppercase tracking-[-0.03em] text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02] text-[#081931]"
          >
            Built for strength.
          </motion.div>
          <motion.div
            style={{ x: rightGlide }}
            className="text-right font-display font-bold uppercase tracking-[-0.03em] text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02] text-[#0077E6]"
          >
            Restored to last.
          </motion.div>
        </div>
      </div>
    </section>
  )
}

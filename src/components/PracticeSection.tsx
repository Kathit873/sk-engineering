import React from 'react'

export const PracticeSection: React.FC = () => {
  return (
    <section id="practice" className="bg-white py-24 sm:py-28 lg:py-32 border-b border-[#DDE3EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0077E6]">
              Our Practice
            </h2>
            <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#081931] leading-snug">
              Practical civil engineering built around longevity, not shortcuts.
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-lg sm:text-[21px] leading-[1.65] text-[#263850] font-normal max-w-3xl">
              Buildings rarely fail overnight. Water ingress, carbonation, unsealed expansion joints, and concrete spalling quietly compromise structural life long before surface damage appears. S K Engineering combines careful diagnostics with material science to restore existing structures and protect new developments from day one.
            </p>

            <div className="mt-14 pt-10 border-t border-[#DDE3EC] grid sm:grid-cols-3 gap-8">
              <div>
                <div className="font-display font-semibold text-base text-[#081931]">
                  Root-Cause Diagnosis
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5E78]">
                  Every project begins by tracing active moisture paths, crack movement, and reinforcement condition before work starts.
                </p>
              </div>
              <div>
                <div className="font-display font-semibold text-base text-[#081931]">
                  Matched Material Systems
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5E78]">
                  Repair mortars, injection resins, elastomeric membranes, and coatings selected specifically for each structure&apos;s exposure.
                </p>
              </div>
              <div>
                <div className="font-display font-semibold text-base text-[#081931]">
                  Clean Site Execution
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5E78]">
                  Disciplined surface preparation, supervised application stages, and verification testing before handover.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

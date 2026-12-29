import React from 'react'
import { INFRASTRUCTURE_ITEMS, INFRASTRUCTURE_STATS } from '../data/skData'

export const InfrastructureSection: React.FC = () => {
  return (
    <section id="infrastructure" className="bg-white py-24 sm:py-28 lg:py-32 border-b border-[#DDE3EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 pb-14 border-b border-[#DDE3EC]">
          <div className="lg:col-span-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0077E6]">
              Infrastructure &amp; Execution Capability
            </h2>
            <p className="mt-3 font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[clamp(2rem,3.6vw,2.85rem)] text-[#081931]">
              In-house machinery, scaffolding, and technical backing.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-8 self-end">
            {INFRASTRUCTURE_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-[#0077E6] pl-5">
                <div className="font-display font-semibold text-2xl sm:text-3xl text-[#081931] tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#4F627A] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Site Scaffolding & Assessment Visual */}
        <figure className="mt-12 mb-4 bg-[#F5F7FA] border border-[#DDE3EC]">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#081931]">
            <img
              src="/images/real-building-scaffolding.webp"
              alt="Multi-story building covered with green safety netting and scaffolding for structural condition assessment and rehabilitation"
              width={830}
              height={617}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="px-6 py-4 text-sm text-[#354861] border-t border-[#DDE3EC]">
            Any type of structure needs periodical condition assessment and care — and this is where our role begins.
          </figcaption>
        </figure>

        {/* Clean 2x2 Architectural Capability Grid */}
        <div className="grid md:grid-cols-2 border-b border-[#DDE3EC]">
          {INFRASTRUCTURE_ITEMS.map((item, idx) => (
            <div
              key={item.number}
              className={`py-10 sm:py-12 ${
                idx % 2 === 0 ? 'md:pr-12 md:border-r md:border-[#DDE3EC]' : 'md:pl-12'
              } ${idx < 2 ? 'border-b border-[#DDE3EC]' : 'border-b md:border-b-0 border-[#DDE3EC] last:border-b-0'}`}
            >
              <div className="text-xs font-semibold text-[#0077E6] tabular-nums mb-3">
                {item.number}
              </div>
              <h3 className="font-display font-semibold text-xl text-[#081931]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#3B4E68] max-w-lg">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import React from 'react'

const PRIMARY_PHRASES = [
  'RCC REHABILITATION',
  'INJECTION GROUTING',
  'REBAR FIXING',
  'EXTERIOR PAINTS',
  'WATERPROOFING SYSTEMS',
  'EXPANSION JOINTS',
  'PU INDUSTRIAL FLOORING',
  'SPORTS COATINGS',
]

const SECONDARY_PHRASES = [
  '30,000+ SQ. FT. SCAFFOLDING',
  '7,500+ SQ. FT. FORMWORK',
  '600+ STEEL PROPS',
  '150-BAR WATER-JET',
  'BOSCH & HILTI SYSTEMS',
  'SURAT, GUJARAT',
]

export const DualMarquee: React.FC = () => {
  const track1 = [...PRIMARY_PHRASES, ...PRIMARY_PHRASES]
  const track2 = [...SECONDARY_PHRASES, ...SECONDARY_PHRASES, ...SECONDARY_PHRASES]

  return (
    <div className="marquee-wrapper relative overflow-hidden border-y border-[#DDE3EC] bg-[#F5F7FA] select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F5F7FA] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F5F7FA] to-transparent" />

      {/* Track 1 — Forward */}
      <div className="py-5">
        <div className="animate-sk-marquee items-center">
          {track1.map((phrase, idx) => (
            <div key={`${phrase}-${idx}`} className="flex items-center gap-8 px-4 sm:gap-10 sm:px-5 shrink-0">
              <span
                className={`font-display text-xl sm:text-3xl font-bold tracking-[0.06em] whitespace-nowrap ${
                  idx % 2 === 0 ? 'text-[#081931]' : 'text-[#5A6E87]'
                }`}
              >
                {phrase}
              </span>
              <span aria-hidden="true" className="text-sm font-bold text-[#0077E6]">
                /
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Track 2 — Reverse Subtle Strip */}
      <div className="border-t border-[#DDE3EC] bg-white py-2.5">
        <div className="animate-sk-marquee-reverse items-center">
          {track2.map((phrase, idx) => (
            <div key={`sec-${phrase}-${idx}`} className="flex items-center gap-6 px-4 sm:px-6 shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4A5E78] whitespace-nowrap">
                {phrase}
              </span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0077E6]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

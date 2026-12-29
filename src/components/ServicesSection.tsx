import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, ChevronDown } from 'lucide-react'
import { SERVICES, type DivisionId, getWhatsAppUrl } from '../data/skData'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './WhatsAppIcon'

interface ServicesSectionProps {
  selectedServiceId: string
  onSelectService: (serviceId: string) => void
  onOpenBooking: (preselectServiceId?: string) => void
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedServiceId,
  onSelectService,
  onOpenBooking,
}) => {
  const [divisionFilter, setDivisionFilter] = React.useState<'all' | DivisionId>('all')

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0]

  const visibleGroups: { division: DivisionId; heading: string; description: string }[] = [
    {
      division: 'rehab' as DivisionId,
      heading: 'Structural Rehab & Repairs',
      description: 'Restoring load integrity, stopping active seepage, and renewing building envelopes.',
    },
    {
      division: 'new-project' as DivisionId,
      heading: 'New Project Engineering',
      description: 'Built-in waterproofing, joint assemblies, PU parking decks, and protective finishes.',
    },
  ].filter((g) => divisionFilter === 'all' || g.division === divisionFilter)

  const handleDropdownJump = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value
    setDivisionFilter('all')
    onSelectService(id)
  }

  return (
    <section id="services" className="bg-[#F5F7FA] py-24 sm:py-28 lg:py-32 border-b border-[#DDE3EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header + Direct Service Dropdown Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#DDE3EC]">
          <Reveal className="max-w-2xl">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0077E6]">
              Capabilities &amp; Services
            </h2>
            <p className="mt-3 font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[clamp(2rem,4vw,3.1rem)] text-[#081931]">
              Two specialised divisions. Eight core disciplines.
            </p>
          </Reveal>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Clean Native-Style Styled Dropdown for Instant Service Selection */}
            <div className="relative min-w-[260px]">
              <label htmlFor="service-jump-dropdown" className="sr-only">
                Jump to a service
              </label>
              <select
                id="service-jump-dropdown"
                value={activeService.id}
                onChange={handleDropdownJump}
                className="w-full appearance-none bg-white border border-[#C6D1E0] hover:border-[#0077E6] focus:border-[#0077E6] focus:outline-none px-4 pr-10 py-3 text-sm font-medium text-[#081931] cursor-pointer transition-colors"
              >
                <optgroup label="Structural Rehab & Repairs">
                  {SERVICES.filter((s) => s.division === 'rehab').map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.title}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="New Project Engineering">
                  {SERVICES.filter((s) => s.division === 'new-project').map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.title}
                    </option>
                  ))}
                </optgroup>
              </select>
              <ChevronDown className="pointer-events-none h-4 w-4 text-[#0077E6] absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Minimal Underline Division Filter */}
            <div className="flex items-center gap-5 border-b border-[#DDE3EC] sm:border-b-0">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'rehab', label: 'Rehab' },
                  { id: 'new-project', label: 'New Projects' },
                ] as const
              ).map((tab) => {
                const active = divisionFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setDivisionFilter(tab.id)
                      if (tab.id !== 'all') {
                        const first = SERVICES.find((s) => s.division === tab.id)
                        if (first && activeService.division !== tab.id) onSelectService(first.id)
                      }
                    }}
                    className={`py-2 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#0077E6] text-[#081931]'
                        : 'border-transparent text-[#5A6C84] hover:text-[#081931]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Main Split Layout: Expandable Service Accordion List + Sticky Clean Editorial Preview */}
        <div className="mt-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Structured Accordion / Dropdown List */}
          <div className="lg:col-span-6 space-y-12">
            {visibleGroups.map((group) => {
              const items = SERVICES.filter((s) => s.division === group.division)
              return (
                <div key={group.division}>
                  <div className="mb-4">
                    <h3 className="font-display font-semibold text-xl text-[#081931]">
                      {group.heading}
                    </h3>
                    <p className="text-sm text-[#4F627A] mt-1">{group.description}</p>
                  </div>

                  <div className="border-t border-[#CBD5E3] divide-y divide-[#CBD5E3]">
                    {items.map((service) => {
                      const isOpen = service.id === activeService.id
                      return (
                        <div key={service.id} className="bg-transparent">
                          <button
                            type="button"
                            onClick={() => onSelectService(service.id)}
                            aria-expanded={isOpen}
                            className="w-full py-5 flex items-start justify-between gap-4 text-left group cursor-pointer"
                          >
                            <div className="flex items-baseline gap-4">
                              <span
                                className={`text-xs font-semibold tabular-nums transition-colors ${
                                  isOpen ? 'text-[#0077E6]' : 'text-[#7B8CA3] group-hover:text-[#0077E6]'
                                }`}
                              >
                                {service.code}
                              </span>
                              <span
                                className={`font-display text-[17px] sm:text-lg font-medium leading-snug transition-colors ${
                                  isOpen ? 'text-[#0077E6]' : 'text-[#081931] group-hover:text-[#0077E6]'
                                }`}
                              >
                                {service.title}
                              </span>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 mt-1.5 transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#0077E6]' : 'text-[#7B8CA3]'
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.24, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="pb-6 pl-0 sm:pl-12 space-y-5">
                                  <p className="text-[14.5px] leading-[1.7] text-[#354861]">
                                    {service.description}
                                  </p>

                                  <ul className="space-y-2 border-l-2 border-[#0077E6] pl-4">
                                    {service.deliverables.slice(0, 4).map((item) => (
                                      <li key={item} className="text-sm text-[#1F324B]">
                                        {item}
                                      </li>
                                    ))}
                                  </ul>

                                  {/* Mobile/tablet inline photo so small screens always see the selected visual */}
                                  <div className="lg:hidden aspect-[4/3] w-full overflow-hidden bg-[#081931]">
                                    <img
                                      src={service.image}
                                      alt={service.imageAlt}
                                      width={1152}
                                      height={864}
                                      loading="lazy"
                                      decoding="async"
                                      className="h-full w-full object-cover"
                                    />
                                  </div>

                                  <div className="pt-1 flex flex-wrap items-center gap-5">
                                    <button
                                      type="button"
                                      onClick={() => onOpenBooking(service.id)}
                                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#081931] hover:text-[#0077E6] transition-colors cursor-pointer"
                                    >
                                      <Calendar className="h-4 w-4 text-[#0077E6]" />
                                      Book Site Visit
                                    </button>
                                    <a
                                      href={getWhatsAppUrl(service.title)}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077E6] hover:text-[#081931] transition-colors"
                                    >
                                      <WhatsAppIcon className="h-4 w-4" />
                                      Enquire on WhatsApp
                                    </a>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: Sticky Editorial Photograph & Technical Details */}
          <div className="hidden lg:block lg:col-span-6 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white border border-[#DDE3EC] overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#081931]">
                  <img
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    width={1152}
                    height={864}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0077E6]">
                    {activeService.divisionLabel}
                  </div>
                  <h4 className="mt-2 font-display font-semibold text-2xl text-[#081931]">
                    {activeService.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#42546E]">
                    {activeService.tagline}
                  </p>

                  <dl className="mt-6 pt-6 border-t border-[#DDE3EC] grid grid-cols-2 gap-x-6 gap-y-4">
                    {activeService.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6B7E96]">
                          {spec.label}
                        </dt>
                        <dd className="text-sm font-medium text-[#081931] mt-0.5">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7 pt-6 border-t border-[#DDE3EC] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenBooking(activeService.id)}
                      className="inline-flex items-center gap-2 bg-[#081931] hover:bg-[#0077E6] text-white px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Book Site Visit
                    </button>
                    <a
                      href={getWhatsAppUrl(activeService.title)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-[#081931] hover:border-[#0077E6] text-[#081931] hover:text-[#0077E6] px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      WhatsApp Us
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

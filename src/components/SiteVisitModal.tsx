import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Phone, X } from 'lucide-react'
import { CONTACT, SERVICES, getCallUrl, getWhatsAppUrl } from '../data/skData'
import { WhatsAppIcon } from './WhatsAppIcon'

interface SiteVisitModalProps {
  open: boolean
  preselectServiceId?: string
  onClose: () => void
}

const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
]

const TODAY_ISO = new Date().toISOString().split('T')[0]

function getDefaultDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

export const SiteVisitModal: React.FC<SiteVisitModalProps> = ({
  open,
  preselectServiceId,
  onClose,
}) => {
  const [serviceId, setServiceId] = useState(preselectServiceId || SERVICES[0].id)
  const [visitDate, setVisitDate] = useState(getDefaultDate)
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0])
  const [propertyType, setPropertyType] = useState('Residential Building')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')

  const selectedService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formattedMessage = [
      `Hello S K Engineering, I would like to book a site visit.`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${selectedService.title}`,
      `Property Type: ${propertyType}`,
      `Preferred Date: ${visitDate}`,
      `Preferred Time: ${timeSlot}`,
      `Site Location: ${address.trim()}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n')

    const url = getWhatsAppUrl(undefined, formattedMessage)
    window.open(url, '_blank', 'noopener,noreferrer')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-visit-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#061326]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white text-[#081931] border border-[#DDE3EC] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-7 py-5 bg-white border-b border-[#DDE3EC]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0077E6]">
                  <Calendar className="h-3.5 w-3.5" />
                  Site Visit Booking
                </div>
                <h3 id="site-visit-title" className="font-display font-semibold text-xl text-[#081931] mt-0.5">
                  Book a Site Inspection
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close site visit booking"
                className="h-9 w-9 inline-flex items-center justify-center text-[#42546E] hover:text-[#081931] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
              <p className="text-sm text-[#4A5E78] leading-relaxed">
                Choose your preferred date, time slot, and service. Submitting opens WhatsApp with your site visit details ready to send immediately.
              </p>

              <div>
                <label htmlFor="visit-service" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                  Service Needed *
                </label>
                <select
                  id="visit-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full bg-white border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931]"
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
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visit-date" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    id="visit-date"
                    required
                    type="date"
                    value={visitDate}
                    min={TODAY_ISO}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-white border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931]"
                  />
                </div>
                <div>
                  <label htmlFor="visit-slot" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                    Preferred Time Slot *
                  </label>
                  <select
                    id="visit-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-white border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visit-name" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="visit-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931] placeholder:text-[#94A3B8]"
                  />
                </div>
                <div>
                  <label htmlFor="visit-phone" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="visit-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931] placeholder:text-[#94A3B8]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visit-property" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                    Property Type
                  </label>
                  <select
                    id="visit-property"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-white border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931]"
                  >
                    <option>Residential Building</option>
                    <option>Commercial Tower / Office</option>
                    <option>Industrial / Warehouse</option>
                    <option>Independent Villa / Bungalow</option>
                    <option>New Construction Site</option>
                    <option>Sports / Clubhouse Deck</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="visit-address" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                    Site Area / City *
                  </label>
                  <input
                    id="visit-address"
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Area, city"
                    className="w-full border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931] placeholder:text-[#94A3B8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="visit-notes" className="block text-xs font-medium text-[#2A3B54] mb-1.5">
                  Brief Issue or Scope (Optional)
                </label>
                <textarea
                  id="visit-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. basement leakage, terrace waterproofing, concrete repair..."
                  className="w-full border border-[#C6D1E0] focus:border-[#0077E6] focus:outline-none px-3.5 py-3 text-sm text-[#081931] placeholder:text-[#94A3B8] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#081931] hover:bg-[#0077E6] text-white py-3.5 px-5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Confirm Booking on WhatsApp
                </button>
                <a
                  href={getCallUrl()}
                  className="inline-flex items-center justify-center gap-2 border border-[#081931] text-[#081931] hover:bg-[#F5F7FA] py-3.5 px-5 text-sm font-medium transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#0077E6]" />
                  Call {CONTACT.whatsappDisplay}
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

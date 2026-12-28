import React from 'react'
import { CONTACT, PROCESS_PHASES, getWhatsAppUrl } from '../data/skData'
import { InstagramIcon } from './InstagramIcon'
import { WhatsAppIcon } from './WhatsAppIcon'

export const ProcessSection: React.FC = () => {
  return (
    <>
      {/* Clean Print-Editorial Process Table */}
      <section id="process" className="bg-white py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0077E6]">
                How We Work
              </h2>
              <p className="mt-3 font-display font-semibold tracking-[-0.025em] leading-[1.12] text-3xl sm:text-4xl text-[#081931]">
                A disciplined four-stage process.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4A5E78] max-w-sm">
                Clear inspection findings, honest material recommendations, and supervised workmanship from first site visit through final handover.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#CBD5E3] divide-y divide-[#CBD5E3]">
              {PROCESS_PHASES.map((step) => (
                <div
                  key={step.phase}
                  className="py-8 grid sm:grid-cols-12 gap-4 sm:gap-8 items-start"
                >
                  <div className="sm:col-span-2 font-display text-2xl font-semibold text-[#0077E6] tabular-nums">
                    {step.phase}
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-display font-semibold text-lg text-[#081931]">
                      {step.title}
                    </h3>
                    <div className="text-xs text-[#6B7E96] mt-1">{step.deliverable}</div>
                  </div>
                  <p className="sm:col-span-6 text-sm leading-[1.7] text-[#3B4E68]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vivid Azure WhatsApp Contact Band */}
      <section id="contact" className="bg-[#0077E6] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.02em] leading-tight">
              Need a structural repair, waterproofing system, or coating quote?
            </h2>
            <p className="mt-3 text-white/90 text-base">
              Message us directly on WhatsApp ({CONTACT.whatsappDisplay}) to discuss your site, or view our work on Instagram at {CONTACT.instagramHandle}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-white text-[#081931] hover:bg-[#081931] hover:text-white px-7 py-4 text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Contact us on WhatsApp
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 border border-white/55 hover:border-white hover:bg-white/10 text-white px-6 py-4 text-sm font-medium transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
              {CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

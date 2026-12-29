import React from 'react'
import { motion } from 'framer-motion'
import { getWhatsAppUrl } from '../data/skData'
import { WhatsAppIcon } from './WhatsAppIcon'

export const FloatingWhatsApp: React.FC = () => {
  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 18, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Chat with S K Engineering on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white h-13 px-4 rounded-full shadow-[0_10px_30px_rgba(8,25,49,0.28)] transition-colors focus:outline-none focus:ring-2 focus:ring-[#081931] focus:ring-offset-2"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold tracking-wide whitespace-nowrap pr-0.5">
        WhatsApp Us
      </span>
    </motion.a>
  )
}

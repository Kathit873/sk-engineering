import React from 'react'
import { motion } from 'framer-motion'

const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface RevealProps {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 20,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.65, delay, ease: EASE_ARCH }}
    className={className}
  >
    {children}
  </motion.div>
)

export const RuleDraw: React.FC<{ className?: string; delay?: number }> = ({
  className = 'bg-[#DDE3EC]',
  delay = 0,
}) => (
  <motion.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.85, delay, ease: EASE_ARCH }}
    style={{ transformOrigin: '0% 50%' }}
    className={`h-px w-full ${className}`}
    aria-hidden="true"
  />
)

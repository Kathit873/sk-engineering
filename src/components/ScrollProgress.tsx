import React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="fixed top-20 left-0 right-0 h-[2px] bg-[#0077E6] z-[55] pointer-events-none"
    />
  )
}

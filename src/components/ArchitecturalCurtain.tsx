import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SkMark } from './SkLogo'

/**
 * Architectural counter preloader inspired by itsah's curtain opener,
 * adapted to S K Engineering's dark blue (#081931), vivid azure (#0077E6), and white.
 */
export const ArchitecturalCurtain: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
      if (window.sessionStorage.getItem('sk_curtain_seen') === '1') return false
    } catch {
      // Ignore storage access errors in private browsing
    }
    return true
  })
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (!visible) return
    try {
      window.sessionStorage.setItem('sk_curtain_seen', '1')
    } catch {
      // Ignore storage access errors
    }
    const start = performance.now()
    const duration = 680
    let raf = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setPct(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => setVisible(false), 180)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] bg-[#081931] text-white flex flex-col justify-between p-6 sm:p-10 pointer-events-none"
          aria-hidden="true"
        >
          {/* Top thin progress bar */}
          <div className="h-[2px] w-full bg-white/12 overflow-hidden">
            <div
              className="h-full bg-[#3EA6FF] origin-left transition-transform duration-75"
              style={{ transform: `scaleX(${pct / 100})` }}
            />
          </div>

          <div className="flex flex-col items-center justify-center gap-4">
            <SkMark primary="#FFFFFF" accent="#3EA6FF" className="h-14 w-14" />
            <div className="text-center">
              <div className="font-display text-lg font-bold tracking-[0.2em] uppercase">
                S K Engineering
              </div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#3EA6FF] mt-1">
                Engineering the past, present and beyond
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between font-display tabular-nums">
            <span className="text-xs uppercase tracking-[0.2em] text-white/50">
              Surat, Gujarat
            </span>
            <span className="text-4xl sm:text-6xl font-semibold tracking-tight text-white">
              {String(pct).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

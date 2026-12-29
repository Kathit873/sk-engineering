import React, { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

interface CountUpProps {
  value: string
  className?: string
}

/**
 * Smoothly animates leading integer values like "30,000+", "7,500+", "600+", "150-bar"
 * while preserving commas and suffixes cleanly.
 */
export const CountUp: React.FC<CountUpProps> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const match = value.match(/^([\d,]+)(.*)$/)
  const target = match ? Number(match[1].replace(/,/g, '')) : 0
  const suffix = match ? match[2] : ''
  const [display, setDisplay] = useState(match ? value : value)

  useEffect(() => {
    if (!inView || !match) return
    const controls = animate(0, target, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest).toLocaleString('en-US')}${suffix}`)
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, suffix])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

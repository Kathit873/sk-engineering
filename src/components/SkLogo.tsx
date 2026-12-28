import React from 'react'

interface SkLogoProps {
  variant?: 'light' | 'dark'
  compact?: boolean
  className?: string
}

export const SkMark: React.FC<{
  primary?: string
  accent?: string
  className?: string
}> = ({ primary = '#081931', accent = '#0077E6', className = 'h-9 w-9' }) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="S K Engineering Monogram"
  >
    <path d="M31 10H48.5V48.5L31 66.5V10Z" fill={primary} />
    <path d="M65.5 58L97 96H71.5L51.5 70.5L65.5 58Z" fill={accent} />
    <path
      d="M92 31C73 31 61.5 40 50.5 54.5C41 67 31 76.5 11.5 76.5V96C38.5 96 52.5 81 64.5 64.5C73.5 52 80 48.5 92 48.5V31Z"
      fill={primary}
    />
  </svg>
)

export const SkLogo: React.FC<SkLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light'
  const primary = isLight ? '#FFFFFF' : '#081931'
  const accent = isLight ? '#2EA3FF' : '#0077E6'
  const divider = isLight ? 'bg-white/25' : 'bg-[#081931]/20'
  const subText = isLight ? 'text-white/70' : 'text-[#42546E]'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="flex flex-col items-center">
        <SkMark primary={primary} accent={accent} className={compact ? 'h-8 w-8' : 'h-9 w-9'} />
        <span
          className={`font-display text-[8px] font-medium uppercase tracking-[0.2em] leading-none mt-0.5 ${
            isLight ? 'text-white/90' : 'text-[#081931]'
          }`}
        >
          Engineering
        </span>
      </div>
      <span className={`w-px self-stretch my-1 ${divider}`} aria-hidden="true" />
      <div className="flex flex-col justify-center">
        <span
          className={`font-display font-bold leading-none tracking-[0.12em] uppercase ${
            compact ? 'text-[15px]' : 'text-[17px]'
          } ${isLight ? 'text-white' : 'text-[#081931]'}`}
        >
          S K Engineering
        </span>
        <span className={`text-[10.5px] leading-snug mt-1 ${subText} hidden sm:block`}>
          Structural Rehabilitation &amp; Specialised Engineering
        </span>
      </div>
    </div>
  )
}

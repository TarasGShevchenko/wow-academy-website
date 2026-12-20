import { LOGO_PATH, LOGO_VIEWBOX, MARK_PATH, MARK_VIEWBOX } from './paths'

interface LogoProps {
  className?: string
  // Accessible name; pass '' for a decorative copy
  title?: string
}

// Colored with `currentColor`: set it with a text-* class
export function Logo({ className = '', title = 'wow.academy' }: LogoProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <path fill="currentColor" fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  )
}

export function LogoMark({ className = '', title = 'wow.academy' }: LogoProps) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <path fill="currentColor" fillRule="evenodd" d={MARK_PATH} />
    </svg>
  )
}

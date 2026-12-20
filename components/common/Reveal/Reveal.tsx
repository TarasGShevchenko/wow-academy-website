'use client'

import { ComponentType } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

type RevealTag = 'div' | 'section' | 'h1' | 'h2' | 'h3' | 'p'

type RevealProps<T extends RevealTag> = HTMLMotionProps<T> & {
  as?: T
  // Extra delay in seconds, e.g. index * 0.1 for items in a group
  delay?: number
  // Animate on mount instead of when scrolled into view
  onMount?: boolean
}

// Default fade-up animation. Any motion prop passed in (initial, transition, …) overrides it;
// `transition` is merged with the defaults.
export function Reveal<T extends RevealTag = 'div'>({
  as,
  delay = 0,
  onMount = false,
  transition,
  ...props
}: RevealProps<T>) {
  const Component = motion[as ?? 'div'] as unknown as ComponentType<HTMLMotionProps<T>>
  const trigger = onMount
    ? { animate: { opacity: 1, y: 0 } }
    : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }

  return (
    <Component
      initial={{ opacity: 0, y: 30 }}
      {...trigger}
      transition={{ duration: 0.5, ease: 'easeOut', delay, ...transition }}
      {...(props as HTMLMotionProps<T>)}
    />
  )
}

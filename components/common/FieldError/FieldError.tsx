'use client'

import { AnimatePresence, motion } from 'framer-motion'

interface FieldErrorProps {
  message: string
  className?: string
}

export function FieldError({ message, className = '' }: FieldErrorProps) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={`overflow-hidden pt-1 text-xs font-medium ${className}`}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

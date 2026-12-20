'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, X } from 'lucide-react'

import { designs } from '@/constants'

// Floating button for the client to flip between the design drafts. Delete with app/v*.
export function DesignSwitcher() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const current = designs.findIndex((design) => design.href === pathname)

  const linkClass = (active: boolean) =>
    `flex size-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
      active ? 'bg-white text-black' : 'text-white/80 hover:bg-white/15 hover:text-white'
    }`

  return (
    <nav
      aria-label="Варіанти дизайну"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 z-[60] flex items-center gap-1 rounded-full bg-black/80 p-1 shadow-xl backdrop-blur"
    >
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Сховати варіанти' : 'Інші варіанти дизайну'}
        className="flex h-10 min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-sm font-bold text-white"
      >
        {isOpen ? (
          <X className="size-4" />
        ) : (
          <>
            <LayoutGrid className="size-4" />
            {current >= 0 && (
              <span>
                {current + 1}/{designs.length}
              </span>
            )}
          </>
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 'auto', opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="flex items-center gap-1 overflow-hidden"
          >
            {designs.map((design, index) => (
              <Link
                key={design.href}
                href={design.href}
                onClick={() => setIsOpen(false)}
                aria-label={`Варіант ${index + 1}: ${design.name}`}
                aria-current={pathname === design.href ? 'page' : undefined}
                className={linkClass(pathname === design.href)}
              >
                {index + 1}
              </Link>
            ))}
            <Link
              href="/"
              aria-label="Всі варіанти"
              className={`${linkClass(false)} w-auto px-3 whitespace-nowrap`}
            >
              Усі
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

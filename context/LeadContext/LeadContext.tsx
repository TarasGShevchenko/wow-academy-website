'use client'

import { createContext, ReactNode, useContext, useState } from 'react'

import { SECTION_IDS } from '@/constants'
import { scrollToSection } from '@/utils'

interface LeadContextType {
  // Course code picked in the form or on a course card; '' = not chosen
  course: string
  setCourse: (course: string) => void
  // Preselect a course and scroll to the form
  chooseCourse: (course: string) => void
}

const LeadContext = createContext<LeadContextType | undefined>(undefined)

export function LeadProvider({ children }: { children: ReactNode }) {
  const [course, setCourse] = useState('')

  const chooseCourse = (value: string) => {
    setCourse(value)
    scrollToSection(SECTION_IDS.form)
  }

  return (
    <LeadContext.Provider value={{ course, setCourse, chooseCourse }}>
      {children}
    </LeadContext.Provider>
  )
}

export function useLead() {
  const context = useContext(LeadContext)
  if (!context) {
    throw new Error('useLead must be used within a LeadProvider')
  }
  return context
}

import type { LucideIcon } from 'lucide-react'

export type CourseType = {
  // Sent to Telegram and shown big on the card: FULL, STANDARD, БАЗА…
  code: string
  title: string
  description: string
  hours: string
  price: string
  features: string[]
}

export type AdvantageType = {
  icon: LucideIcon
  title: string
  text: string
}

export type StepType = {
  title: string
  text: string
}

export type SendFormType = {
  name: string
  phone: string
  course: string
}

export type SendFormErrorsType = {
  name: string
  phone: string
}

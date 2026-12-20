export * from './seo'
export * from './analytics'

import { parsePhoneNumberFromString } from 'libphonenumber-js'

import { SendFormErrorsType, SendFormType } from '@/types'

export const DEFAULT_FORM_ERRORS: SendFormErrorsType = { name: '', phone: '' }

export async function sendLeadToTelegram(lead: SendFormType) {
  const response = await fetch('/api/telegram', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  })

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Помилка надсилання')
  }

  return data
}

export const validateForm = (
  name: string,
  phone: string
): { valid: boolean; errors: SendFormErrorsType } => {
  const errors: SendFormErrorsType = { ...DEFAULT_FORM_ERRORS }

  if (!name.trim()) {
    errors.name = 'Введи своє імʼя'
  }

  if (isPhoneEmpty(phone)) {
    errors.phone = 'Введи номер телефону'
  } else {
    // The 'UA' default only applies to numbers without "+": "+385 …" would pass as Croatian,
    // so the parsed country has to be checked too
    const parsed = parsePhoneNumberFromString(phone, 'UA')
    if (!parsed || parsed.country !== 'UA' || !parsed.isValid()) {
      errors.phone = 'Введи коректний український номер'
    }
  }

  return { valid: !errors.name && !errors.phone, errors }
}

export const PHONE_PREFIX = '+380 '

// Formats input as +380 XX XXX XX XX while typing. The +380 prefix is fixed and can't be erased:
// typed or pasted 0501234567, 501234567 or +380501234567 all become +380 50 123 45 67.
export const formatPhoneNumber = (value: string) => {
  let national: string

  if (value.includes('+380')) {
    // Prefix intact; digits may also be typed before it if the caret landed there
    national = value.replace('+380', '').replace(/\D/g, '')
  } else {
    national = value.replace(/\D/g, '')
    // Typed or pasted with the code but without "+"
    if (national.startsWith('380')) national = national.slice(3)
    // A digit of the prefix was erased (+38 50…): drop what's left of it
    else if (value.startsWith('+')) national = national.slice(2)
  }

  // A full number with the code pasted after the prefix
  if (national.startsWith('380') && national.length > 9) national = national.slice(3)
  // Local format: 050… → 50…
  if (national.startsWith('0')) national = national.slice(1)
  national = national.slice(0, 9)

  if (!national) return PHONE_PREFIX

  const groups = [
    national.slice(0, 2),
    national.slice(2, 5),
    national.slice(5, 7),
    national.slice(7, 9),
  ]
  return ['+380', ...groups.filter(Boolean)].join(' ')
}

// True when nothing but the +380 prefix is in the field
export const isPhoneEmpty = (phone: string) => phone.replace(/\D/g, '').replace(/^380/, '') === ''

export const scrollToSection = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

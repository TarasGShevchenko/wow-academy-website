'use client'

import { ChangeEvent, FocusEvent, SubmitEvent, useState } from 'react'

import { useLead } from '@/context'
import {
  DEFAULT_FORM_ERRORS,
  formatPhoneNumber,
  isPhoneEmpty,
  PHONE_PREFIX,
  sendLeadToTelegram,
  trackLead,
  validateForm,
} from '@/utils'

const DEFAULT_FORM_DATA = { name: '', phone: '' }

// State and submit flow of the lead form: validate, send to Telegram, then show the success
// message in place of the form (no thank-you page). The course lives in LeadContext, so a
// course card can preselect it.
export function useLeadForm() {
  const { course, setCourse } = useLead()

  const [formData, setFormData] = useState(DEFAULT_FORM_DATA)
  const [errors, setErrors] = useState(DEFAULT_FORM_ERRORS)
  const [sendError, setSendError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const key = name as keyof typeof formData

    setFormData((prev) => ({
      ...prev,
      [key]: key === 'phone' ? formatPhoneNumber(value) : value,
    }))

    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
  }

  // Show the +380 prefix as soon as the phone field is focused, and drop it if left empty
  const phoneFocusHandlers = {
    onFocus: (e: FocusEvent<HTMLInputElement>) => {
      const input = e.currentTarget
      setFormData((prev) => (prev.phone ? prev : { ...prev, phone: PHONE_PREFIX }))
      // iOS leaves the caret where the empty field was tapped: move it to the end once the
      // prefix is rendered
      requestAnimationFrame(() => {
        const end = input.value.length
        input.setSelectionRange(end, end)
      })
    },
    onBlur: () => setFormData((prev) => (isPhoneEmpty(prev.phone) ? { ...prev, phone: '' } : prev)),
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSendError('')

    const validation = validateForm(formData.name, formData.phone)
    setErrors(validation.errors)
    if (!validation.valid) return

    setIsSubmitting(true)

    try {
      await sendLeadToTelegram({ ...formData, course })
      trackLead(course)
      setIsSent(true)
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Помилка! Спробуй пізніше.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const reset = () => {
    setFormData(DEFAULT_FORM_DATA)
    setErrors(DEFAULT_FORM_ERRORS)
    setSendError('')
    setCourse('')
    setIsSent(false)
  }

  return {
    formData,
    course,
    setCourse,
    errors,
    sendError,
    isSubmitting,
    isSent,
    handleChange,
    phoneFocusHandlers,
    handleSubmit,
    reset,
  }
}

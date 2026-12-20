'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'

import { OTHER_COURSE } from '@/constants'
import { courses } from '@/data'
import { useLeadForm } from '@/utils/useLeadForm'

import { FieldError } from '../FieldError'

export interface LeadFormTheme {
  label: string
  input: string
  inputError: string
  // Course chips (courseStyle 'chips')
  chip: string
  chipActive: string
  // Native select (courseStyle 'select'); reuses `input` for the box
  selectIcon: string
  button: string
  error: string
  // Success message shown in place of the form
  successIcon: string
  successTitle: string
  successText: string
  successButton: string
}

interface LeadFormProps {
  theme: LeadFormTheme
  courseStyle?: 'chips' | 'select'
  submitLabel?: string
  // Called with the name as it is typed ('' after a reset), e.g. to mirror it elsewhere
  onNameChange?: (name: string) => void
}

const COURSE_OPTIONS = [...courses.map((course) => course.code), OTHER_COURSE]

// The one lead form of the site: name, phone, course → Telegram. Each design passes its own
// classes; the behavior (validation, +380 mask, success message) is shared.
export function LeadForm({
  theme,
  courseStyle = 'chips',
  submitLabel = 'Залишити заявку',
  onNameChange,
}: LeadFormProps) {
  const {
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
  } = useLeadForm()

  return (
    <AnimatePresence mode="wait" initial={false}>
      {isSent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center py-6 text-center"
          role="status"
        >
          <span
            className={`mb-5 flex size-16 items-center justify-center rounded-full ${theme.successIcon}`}
          >
            <Check className="size-8" strokeWidth={3} />
          </span>
          <p className={`text-2xl font-bold ${theme.successTitle}`}>
            Дякуємо{formData.name.trim() ? `, ${formData.name.trim()}` : ''}!
          </p>
          <p className={`mt-2 max-w-xs ${theme.successText}`}>
            Заявку отримано. Ми зателефонуємо найближчим часом.
          </p>
          <button
            type="button"
            onClick={() => {
              reset()
              onNameChange?.('')
            }}
            className={`mt-6 cursor-pointer text-sm font-semibold underline underline-offset-4 ${theme.successButton}`}
          >
            Надіслати ще одну заявку
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col">
            <label htmlFor="lead-name" className={`mb-1.5 text-sm font-semibold ${theme.label}`}>
              Твоє імʼя
            </label>
            <input
              id="lead-name"
              type="text"
              name="name"
              autoComplete="given-name"
              value={formData.name}
              onChange={(e) => {
                handleChange(e)
                onNameChange?.(e.target.value)
              }}
              placeholder="Імʼя"
              aria-invalid={!!errors.name}
              className={`w-full text-base transition-all outline-none ${theme.input} ${errors.name ? theme.inputError : ''}`}
            />
            <FieldError message={errors.name} className={theme.error} />
          </div>

          <div className="flex flex-col">
            <label htmlFor="lead-phone" className={`mb-1.5 text-sm font-semibold ${theme.label}`}>
              Номер телефону
            </label>
            <input
              id="lead-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              value={formData.phone}
              {...phoneFocusHandlers}
              onChange={handleChange}
              placeholder="+380 XX XXX XX XX"
              aria-invalid={!!errors.phone}
              className={`w-full text-base transition-all outline-none ${theme.input} ${errors.phone ? theme.inputError : ''}`}
            />
            <FieldError message={errors.phone} className={theme.error} />
          </div>

          {courseStyle === 'chips' ? (
            <fieldset className="flex flex-col">
              <legend className={`mb-2 text-sm font-semibold ${theme.label}`}>
                Який курс цікавить?
              </legend>
              <div className="flex flex-wrap gap-2">
                {COURSE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCourse(course === option ? '' : option)}
                    aria-pressed={course === option}
                    className={`cursor-pointer text-sm font-semibold transition-all ${course === option ? theme.chipActive : theme.chip}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : (
            <div className="flex flex-col">
              <label
                htmlFor="lead-course"
                className={`mb-1.5 text-sm font-semibold ${theme.label}`}
              >
                Який курс цікавить?
              </label>
              <div className="relative">
                <select
                  id="lead-course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className={`w-full cursor-pointer appearance-none text-base transition-all outline-none ${theme.input}`}
                >
                  <option value="">Ще не знаю — допоможіть обрати</option>
                  {COURSE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className={`pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 ${theme.selectIcon}`}
                />
              </div>
            </div>
          )}

          {sendError && <p className={`text-sm font-medium ${theme.error}`}>{sendError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`mt-2 w-full cursor-pointer font-bold transition-all disabled:cursor-wait disabled:opacity-60 ${theme.button}`}
          >
            {isSubmitting ? 'Надсилання...' : submitLabel}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

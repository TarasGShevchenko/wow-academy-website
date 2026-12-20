'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

import { courses } from '@/data'

type Answer = { label: string; next: 'skills' } | { label: string; course: string }

// Two questions → one course code from data/courses
const QUESTIONS: Record<'license' | 'skills', { title: string; answers: Answer[] }> = {
  license: {
    title: 'У тебе вже є посвідчення водія?',
    answers: [
      { label: 'Ні, починаю з нуля', course: 'FULL' },
      { label: 'Ні, але скоро іспит у ТСЦ', course: 'МАРШРУТИ ТСЦ' },
      { label: 'Так, є', next: 'skills' },
    ],
  },
  skills: {
    title: 'Що хочеш підтягнути?',
    answers: [
      { label: 'Їзду по місту', course: 'STANDARD' },
      { label: 'Базові навички', course: 'БАЗА' },
      { label: 'Паркування', course: 'ПАРКОВКА' },
    ],
  },
}

export function CourseFinder({ onChoose }: { onChoose: (course: string) => void }) {
  const [step, setStep] = useState<'license' | 'skills'>('license')
  const [result, setResult] = useState<string | null>(null)

  const course = courses.find((item) => item.code === result)
  const question = QUESTIONS[step]
  const stepIndex = result ? 2 : step === 'license' ? 0 : 1

  const answer = (item: Answer) => {
    if ('next' in item) setStep(item.next)
    else setResult(item.course)
  }

  const restart = () => {
    setStep('license')
    setResult(null)
  }

  return (
    <div className="rounded-[1.75rem] bg-cream-50 p-6 shadow-[8px_8px_0_var(--color-cocoa)] sm:p-8">
      <div className="mb-6 flex items-center gap-2" aria-hidden>
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={`h-1.5 flex-1 rounded-full transition-colors ${index <= stepIndex ? 'bg-wine' : 'bg-cocoa/15'}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {course ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
          >
            <p className="text-cocoa/70">Тобі підійде</p>
            <p className="mt-1 font-display text-4xl font-bold break-words text-wine">
              {course.code}
            </p>
            <p className="mt-2 font-semibold">{course.title}</p>
            <p className="mt-2 text-sm text-cocoa/75">{course.description}</p>
            <button
              type="button"
              onClick={() => onChoose(course.code)}
              className="mt-6 w-full cursor-pointer rounded-xl bg-wine py-4 font-bold text-cream transition-colors hover:bg-cocoa"
            >
              Записатися на {course.code}
            </button>
            <button
              type="button"
              onClick={restart}
              className="mx-auto mt-4 flex cursor-pointer items-center gap-2 text-sm font-semibold text-cocoa/70 hover:text-cocoa"
            >
              <RotateCcw className="size-4" />
              Пройти ще раз
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-sm text-cocoa/60">Питання {stepIndex + 1} з 2</p>
            <p className="mt-1 font-display text-2xl font-bold">{question.title}</p>
            <div className="mt-5 flex flex-col gap-3">
              {question.answers.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => answer(item)}
                  className="cursor-pointer rounded-xl border-2 border-cocoa/15 px-5 py-4 text-left font-semibold transition-colors hover:border-cocoa hover:bg-sky-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

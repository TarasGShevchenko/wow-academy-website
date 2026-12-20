'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, RotateCcw, X } from 'lucide-react'

type Question = {
  text: string
  answers: string[]
  correct: number
  explanation: string
}

// Real rules of the road of Ukraine (ПДР). Keep them exact if edited.
const QUESTIONS: Question[] = [
  {
    text: 'Яка максимальна швидкість дозволена в населеному пункті?',
    answers: ['40 км/год', '50 км/год', '60 км/год'],
    correct: 1,
    explanation: 'У населених пунктах можна їхати не швидше 50 км/год, якщо знаки не кажуть інше.',
  },
  {
    text: 'На перехресті рівнозначних доріг ти маєш дати дорогу транспорту, який…',
    answers: ['наближається праворуч', 'наближається ліворуч', 'їде назустріч'],
    correct: 0,
    explanation: 'Це правило «перешкоди справа»: поступаєшся тому, хто наближається праворуч.',
  },
  {
    text: 'З якого вмісту алкоголю в крові водія вважають нетверезим?',
    answers: ['Будь-який, навіть 0,1 проміле', 'Понад 0,2 проміле', 'Понад 0,5 проміле'],
    correct: 1,
    explanation: 'Межа в Україні — 0,2 проміле. А краще за кермом взагалі без алкоголю.',
  },
]

const LETTERS = ['А', 'Б', 'В']

export function PddQuiz({ onSignUp }: { onSignUp: () => void }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [isDone, setIsDone] = useState(false)

  const question = QUESTIONS[index]

  const pick = (answer: number) => {
    if (picked !== null) return
    setPicked(answer)
    if (answer === question.correct) setScore((value) => value + 1)
  }

  const next = () => {
    if (index === QUESTIONS.length - 1) {
      setIsDone(true)
      return
    }
    setIndex((value) => value + 1)
    setPicked(null)
  }

  const restart = () => {
    setIndex(0)
    setPicked(null)
    setScore(0)
    setIsDone(false)
  }

  const answerClass = (answer: number) => {
    if (picked === null) return 'border-cocoa/20 bg-white hover:border-cocoa'
    if (answer === question.correct) return 'border-cocoa bg-sky'
    if (answer === picked) return 'border-wine bg-wine text-cream'
    return 'border-cocoa/10 bg-white opacity-50'
  }

  return (
    <div className="overflow-hidden rounded-lg border-4 border-cocoa bg-cream-50">
      <div className="flex items-center justify-between bg-cocoa px-5 py-2.5 text-sm font-bold text-sun">
        <span>Білет WOW</span>
        <span className="font-latin">
          {isDone ? 'Готово' : `${index + 1} / ${QUESTIONS.length}`}
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <AnimatePresence mode="wait">
          {isDone ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              aria-live="polite"
            >
              <p className="font-latin text-6xl font-semibold">
                {score}/{QUESTIONS.length}
              </p>
              <p className="mt-3 text-lg font-bold">
                {score === QUESTIONS.length
                  ? 'Теорію ти знаєш. Залишилось відчути авто.'
                  : 'Не страшно: правила ми розберемо прямо в дорозі.'}
              </p>
              <p className="mt-2 text-cocoa/75">
                Інструктор покаже, як це працює на реальних перехрестях Києва.
              </p>
              <button
                type="button"
                onClick={onSignUp}
                className="mt-6 w-full cursor-pointer rounded-md bg-cocoa py-4 text-lg font-bold text-sun transition-colors hover:bg-wine"
              >
                Записатися на водіння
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
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-lg leading-snug font-bold">{question.text}</p>
              <div className="mt-5 flex flex-col gap-2.5">
                {question.answers.map((answer, answerIndex) => (
                  <button
                    key={answer}
                    type="button"
                    onClick={() => pick(answerIndex)}
                    disabled={picked !== null}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border-2 px-4 py-3.5 text-left font-semibold transition-colors disabled:cursor-default ${answerClass(answerIndex)}`}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded bg-cocoa/10 text-sm">
                      {picked !== null && answerIndex === question.correct ? (
                        <Check className="size-4" strokeWidth={3} />
                      ) : picked === answerIndex ? (
                        <X className="size-4" strokeWidth={3} />
                      ) : (
                        LETTERS[answerIndex]
                      )}
                    </span>
                    {answer}
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {picked !== null && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-sm text-cocoa/80" aria-live="polite">
                      <strong>{picked === question.correct ? 'Правильно. ' : 'Не зовсім. '}</strong>
                      {question.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={next}
                      className="mt-4 w-full cursor-pointer rounded-md bg-cocoa py-3.5 font-bold text-sun hover:bg-wine"
                    >
                      {index === QUESTIONS.length - 1 ? 'Мій результат' : 'Наступне питання'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Phone } from 'lucide-react'

import { INSTAGRAM_URL, SECTION_IDS } from '@/constants'
import { advantages, contacts, courses, steps } from '@/data'
import { useLead } from '@/context'
import { scrollToSection } from '@/utils'
import { InstagramIcon, LeadForm, LeadFormTheme, Logo } from '@/components/common'

import { CourseFinder } from './CourseFinder'

// Option 3, "Дорога": bright and playful. The loud element is the course finder in the hero
// (two questions → a course); the road from the logo runs under the hero and along the steps.

const formTheme: LeadFormTheme = {
  label: 'text-cream/70',
  input:
    'rounded-xl border-2 border-cream/20 bg-cream/10 px-4 py-3.5 text-cream placeholder:text-cream/40 focus:border-sky',
  inputError: 'border-red-300!',
  chip: 'rounded-xl bg-cream/10 px-4 py-2.5 text-cream hover:bg-cream/20',
  chipActive: 'rounded-xl bg-sky px-4 py-2.5 text-cocoa',
  selectIcon: 'text-cream',
  button: 'rounded-xl bg-sky py-4 text-lg text-cocoa hover:bg-cream',
  error: 'text-red-200',
  successIcon: 'bg-sky text-cocoa',
  successTitle: 'font-display text-cream',
  successText: 'text-cream/75',
  successButton: 'text-sky',
}

// A strip of asphalt with a moving dashed center line
function Road({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`relative h-14 bg-cocoa ${className}`}>
      <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 animate-[road_1.2s_linear_infinite] bg-[repeating-linear-gradient(90deg,var(--color-sun)_0_32px,transparent_32px_64px)]" />
    </div>
  )
}

export function DesignRoad() {
  const { chooseCourse } = useLead()
  const [activeCode, setActiveCode] = useState(courses[0].code)
  const active = courses.find((course) => course.code === activeCode) ?? courses[0]

  return (
    <div className="min-h-screen bg-sky-100 text-cocoa">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-sky/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" aria-label="На початок сторінки">
            <Logo className="h-9 w-auto text-cocoa" title="wow.academy — на початок" />
          </a>
          <div className="flex items-center gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full text-cocoa hover:bg-cocoa/10"
            >
              <InstagramIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.form)}
              className="cursor-pointer rounded-xl bg-cocoa px-5 py-2.5 text-sm font-bold text-cream hover:bg-wine"
            >
              Записатися
            </button>
          </div>
        </div>
      </header>

      {/* HERO + COURSE FINDER */}
      <section className="bg-sky">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-14 lg:grid-cols-[1fr_28rem] lg:pt-20 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-[2.5rem] leading-[1.08] font-bold sm:text-6xl">
              Не знаєш, з чого почати водіння?
            </h1>
            <p className="mt-5 max-w-md text-lg text-cocoa/80">
              Дай відповідь на два питання, і ми підкажемо курс. Інструктор приїде до тебе, пальне
              вже у вартості.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <CourseFinder onChoose={chooseCourse} />
          </motion.div>
        </div>
        <Road />
      </section>

      {/* COURSES: tabs */}
      <section id={SECTION_IDS.courses} className="bg-cream-50 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Усі курси</h2>

          <div
            role="tablist"
            aria-label="Курси"
            className="-mx-5 mt-8 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-2"
          >
            {courses.map((course) => (
              <button
                key={course.code}
                type="button"
                role="tab"
                aria-selected={course.code === activeCode}
                onClick={() => setActiveCode(course.code)}
                className={`shrink-0 cursor-pointer rounded-xl px-5 py-3 font-display font-bold whitespace-nowrap transition-colors ${
                  course.code === activeCode
                    ? 'bg-cocoa text-cream'
                    : 'bg-sky-100 text-cocoa hover:bg-sky'
                }`}
              >
                {course.code}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={active.code}
              role="tabpanel"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid gap-8 rounded-[1.75rem] border-2 border-cocoa p-6 sm:p-10 lg:grid-cols-[1fr_auto]"
            >
              <div>
                <h3 className="font-display text-3xl font-bold sm:text-4xl">{active.title}</h3>
                <p className="mt-3 max-w-lg text-cocoa/80">{active.description}</p>
                <ul className="mt-6 flex flex-col gap-2">
                  {active.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="flex size-6 items-center justify-center rounded-full bg-sun">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-6 border-t-2 border-dashed border-cocoa/25 pt-6 lg:min-w-56 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-10">
                <div className="flex gap-10 lg:flex-col lg:gap-4">
                  <p>
                    <span className="block font-latin text-5xl font-semibold">{active.hours}</span>
                    <span className="text-sm text-cocoa/70">годин водіння</span>
                  </p>
                  <p>
                    <span className="block font-latin text-5xl font-semibold whitespace-nowrap">
                      {active.price}
                    </span>
                    <span className="text-sm text-cocoa/70">гривень</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => chooseCourse(active.code)}
                  className="cursor-pointer rounded-xl bg-wine px-6 py-4 font-bold text-cream transition-colors hover:bg-cocoa"
                >
                  Записатися на {active.code}
                </button>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      {/* ADVANTAGES: round "road signs" */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {advantages.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center text-center">
              <span className="flex size-20 items-center justify-center rounded-full border-[6px] border-wine bg-cream-50">
                <Icon className="size-8 text-cocoa" />
              </span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-cocoa/75">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* STEPS: milestones along a vertical road */}
      <section id={SECTION_IDS.steps} className="mx-auto max-w-6xl px-5 pb-16 lg:pb-24">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Твій маршрут</h2>
        <ol className="relative mt-10 max-w-2xl">
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-[1.375rem] w-11 -translate-x-1/2 rounded-full bg-cocoa"
          >
            <span className="absolute inset-y-4 left-1/2 w-1 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-sun)_0_18px,transparent_18px_36px)]" />
          </span>
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-6 pb-10 last:pb-0">
              <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-4 border-cocoa bg-sun font-latin font-semibold">
                {index + 1}
              </span>
              <div className="pt-2">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-cocoa/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* LEAD FORM */}
      <section id={SECTION_IDS.form} className="bg-cocoa text-cream">
        <Road className="bg-[#3d1207]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Поїхали?</h2>
            <p className="mt-4 max-w-sm text-lg text-cream/75">
              Залиш номер, і ми передзвонимо, щоб домовитись про перше заняття.
            </p>
          </div>
          <LeadForm theme={formTheme} submitLabel="Записатися" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#3d1207] text-cream/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Logo className="h-10 w-auto text-sky" />
          <div className="flex flex-col gap-2 sm:items-end">
            <a
              href={contacts.phoneHref ?? undefined}
              className="flex items-center gap-2 font-semibold text-cream"
            >
              <Phone className="size-4" />
              {contacts.phone}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-cream"
            >
              <InstagramIcon className="size-4" />
              @wow.academy.kyiv
            </a>
            <p>
              {contacts.city}, © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

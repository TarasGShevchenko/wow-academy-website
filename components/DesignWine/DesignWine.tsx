'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Check, Phone, Plus } from 'lucide-react'

import { INSTAGRAM_URL, SECTION_IDS } from '@/constants'
import { advantages, contacts, courses, steps } from '@/data'
import { useLead } from '@/context'
import { scrollToSection } from '@/utils'
import { InstagramIcon, LeadForm, LeadFormTheme, Logo, PhotoPlaceholder } from '@/components/common'

// Option 2, "Бордо": dark and premium. The loud element is type: course codes set huge in a
// list that opens like an accordion. On phones a sticky button keeps the form one tap away.

const HEADLINE = ['Кермуй', 'так,', 'щоб', 'казали', 'wow.']

const formTheme: LeadFormTheme = {
  label: 'text-cream/60',
  input:
    'rounded-none border-0 border-b-2 border-cream/25 bg-transparent px-0 py-3 text-lg text-cream placeholder:text-cream/30 focus:border-sun [&>option]:bg-wine-900',
  inputError: 'border-red-300!',
  chip: '',
  chipActive: '',
  selectIcon: 'right-0! text-cream/60',
  button: 'rounded-full bg-sun py-4 text-lg text-wine-900 hover:bg-cream',
  error: 'text-red-300',
  successIcon: 'bg-sun text-wine-900',
  successTitle: 'text-cream',
  successText: 'text-cream/70',
  successButton: 'text-sun',
}

export function DesignWine() {
  const { chooseCourse } = useLead()
  const [openCourse, setOpenCourse] = useState<string | null>(courses[0].code)

  const heroRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLElement>(null)
  const heroInView = useInView(heroRef)
  const formInView = useInView(formRef, { amount: 0.2 })
  const showStickyCta = !heroInView && !formInView

  return (
    <div className="min-h-screen bg-wine-900 text-cream">
      {/* HEADER */}
      <header className="fixed top-0 z-50 w-full bg-wine-900/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" aria-label="На початок сторінки">
            <Logo className="h-8 w-auto text-cream" title="wow.academy — на початок" />
          </a>
          <nav className="flex items-center gap-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.courses)}
              className="hidden cursor-pointer rounded-full px-4 py-2 text-cream/80 hover:text-cream sm:block"
            >
              Курси
            </button>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full text-cream/80 hover:text-cream"
            >
              <InstagramIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.form)}
              className="hidden cursor-pointer rounded-full border border-sun px-5 py-2 text-sun transition-colors hover:bg-sun hover:text-wine-900 sm:block"
            >
              Залишити заявку
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-[100svh] flex-col justify-end">
        <div className="absolute inset-0">
          <PhotoPlaceholder
            label="Фото: інструктор і авто школи"
            className="h-full bg-wine pb-[45vh] text-cream"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-wine-900 via-wine-900/80 to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-14 lg:pb-24">
          <h1 className="max-w-4xl text-[3.4rem] leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            {HEADLINE.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: '0.6em' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block pr-[0.25em] ${word === 'wow.' ? 'font-display text-sun' : ''}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p className="mt-6 max-w-md text-lg text-cream/75">
              Курси водіння в Києві: від першого заняття до впевненої їзди містом і іспиту в ТСЦ.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToSection(SECTION_IDS.form)}
                className="cursor-pointer rounded-full bg-sun px-8 py-4 text-lg font-bold text-wine-900 transition-colors hover:bg-cream"
              >
                Залишити заявку
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(SECTION_IDS.courses)}
                className="cursor-pointer px-2 py-2 font-semibold text-cream underline decoration-cream/30 underline-offset-8 hover:decoration-cream"
              >
                Переглянути курси
              </button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-cream/70">
              <li className="flex items-center gap-2">
                <Check className="size-4 text-sky" strokeWidth={3} /> Подача авто до тебе
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-sky" strokeWidth={3} /> Всі витратні матеріали
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* COURSES: accordion */}
      <section id={SECTION_IDS.courses} className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <h2 className="text-lg font-semibold text-cream/60">Курси</h2>
        <ul className="mt-6 border-b border-cream/15">
          {courses.map((course) => {
            const isOpen = openCourse === course.code
            return (
              <li key={course.code} className="border-t border-cream/15">
                <button
                  type="button"
                  onClick={() => setOpenCourse(isOpen ? null : course.code)}
                  aria-expanded={isOpen}
                  className="group flex w-full cursor-pointer items-center gap-4 py-6 text-left"
                >
                  <span
                    className={`flex-1 font-display text-[2rem] leading-none font-bold break-words transition-colors sm:text-6xl lg:text-7xl ${
                      isOpen ? 'text-sun' : 'text-cream group-hover:text-sun'
                    }`}
                  >
                    {course.code}
                  </span>
                  <span className="hidden font-latin text-cream/60 sm:block">
                    {course.hours} год
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-cream/25"
                  >
                    <Plus className="size-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 sm:grid-cols-[1fr_auto] sm:items-end">
                        <div>
                          <p className="text-xl font-bold">{course.title}</p>
                          <p className="mt-2 max-w-lg text-cream/70">{course.description}</p>
                          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/80">
                            <li className="flex items-center gap-2 font-latin">
                              <Check className="size-4 text-sky" strokeWidth={3} />
                              {course.hours} год водіння
                            </li>
                            {course.features.map((feature) => (
                              <li key={feature} className="flex items-center gap-2">
                                <Check className="size-4 text-sky" strokeWidth={3} />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex items-center gap-5 sm:flex-col sm:items-end">
                          <p className="font-latin text-3xl font-semibold">
                            {course.price} <span className="text-base text-cream/60">грн</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => chooseCourse(course.code)}
                            className="cursor-pointer rounded-full bg-cream px-6 py-3 font-bold text-wine-900 transition-colors hover:bg-sun"
                          >
                            Записатися
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </section>

      {/* ADVANTAGES */}
      <section className="bg-wine">
        <div className="mx-auto grid max-w-6xl divide-y divide-cream/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {advantages.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 px-5 py-7 sm:block lg:px-8 lg:py-12">
              <Icon className="size-7 shrink-0 text-sky" />
              <div className="sm:mt-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-cream/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section id={SECTION_IDS.steps} className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <h2 className="max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Від заявки до першого заняття
        </h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="font-latin text-6xl font-semibold text-transparent [-webkit-text-stroke:1.5px_var(--color-sun)]">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-cream/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* LEAD FORM */}
      <section ref={formRef} id={SECTION_IDS.form} className="bg-wine">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Залиш заявку</h2>
            <p className="mt-5 max-w-sm text-lg text-cream/75">
              Передзвонимо, допоможемо обрати курс і домовимось про перше заняття.
            </p>
          </div>
          <LeadForm theme={formTheme} courseStyle="select" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pt-12 pb-28 text-sm text-cream/60 sm:flex-row sm:items-end sm:justify-between sm:pb-12">
        <Logo className="h-12 w-auto text-cream" />
        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href={contacts.phoneHref ?? undefined}
            className="flex items-center gap-2 text-base font-semibold text-cream"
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
      </footer>

      {/* STICKY CTA (phones): hidden over the hero and the form itself */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 z-40 p-3 pl-[7.5rem] sm:hidden"
          >
            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.form)}
              className="w-full cursor-pointer rounded-full bg-sun py-4 text-lg font-bold text-wine-900 shadow-[0_8px_30px_rgba(42,6,16,0.6)]"
            >
              Залишити заявку
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

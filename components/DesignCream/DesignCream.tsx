'use client'

import { motion } from 'framer-motion'
import { Check, Phone } from 'lucide-react'

import { INSTAGRAM_URL, SECTION_IDS } from '@/constants'
import { advantages, contacts, courses, steps } from '@/data'
import { useLead } from '@/context'
import { scrollToSection } from '@/utils'
import { InstagramIcon, LeadForm, LeadFormTheme, Logo, LogoMark } from '@/components/common'

// Option 1, "Кремовий": light and soft. The one loud element is the huge logo mark in the hero;
// courses swipe sideways like Instagram stories.

const CARD_STYLES = [
  { card: 'bg-wine text-cream', muted: 'text-cream/75', button: 'bg-sun text-wine' },
  { card: 'bg-sun text-wine', muted: 'text-wine/75', button: 'bg-wine text-cream' },
  { card: 'bg-cream-50 text-wine', muted: 'text-cocoa/75', button: 'bg-wine text-cream' },
  { card: 'bg-cocoa text-cream', muted: 'text-cream/75', button: 'bg-cream text-cocoa' },
  { card: 'bg-sky text-cocoa', muted: 'text-cocoa/75', button: 'bg-cocoa text-cream' },
]

const formTheme: LeadFormTheme = {
  label: 'text-cream/80',
  input:
    'rounded-2xl border-2 border-transparent bg-cream-50 px-4 py-3.5 text-wine placeholder:text-wine/40 focus:border-sun',
  inputError: 'border-red-300!',
  chip: 'rounded-full border-2 border-cream/30 px-4 py-2 text-cream hover:border-cream/70',
  chipActive: 'rounded-full border-2 border-sun bg-sun px-4 py-2 text-wine',
  selectIcon: 'text-wine',
  button: 'rounded-2xl bg-sun py-4 text-lg text-wine hover:bg-cream',
  error: 'text-red-200',
  successIcon: 'bg-sun text-wine',
  successTitle: 'font-display text-cream',
  successText: 'text-cream/80',
  successButton: 'text-sun',
}

export function DesignCream() {
  const { chooseCourse } = useLead()

  return (
    <div className="min-h-screen bg-cream-50 text-cocoa">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-wine/10 bg-cream-50/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" aria-label="На початок сторінки">
            <Logo className="h-9 w-auto text-wine" title="wow.academy — на початок" />
          </a>
          <div className="flex items-center gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full text-wine transition-colors hover:bg-wine/10"
            >
              <InstagramIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.form)}
              className="cursor-pointer rounded-full bg-wine px-5 py-2.5 text-sm font-bold text-cream transition-colors hover:bg-wine-700"
            >
              Записатися
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <motion.div
          aria-hidden
          initial={{ opacity: 0, x: 80, rotate: -8 }}
          animate={{ opacity: 1, x: 0, rotate: -8 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -right-24 bottom-6 w-[150%] max-w-[1100px] text-cream sm:-right-40 sm:w-[110%] lg:top-10 lg:-right-20 lg:bottom-auto lg:w-[60%]"
        >
          <LogoMark className="h-auto w-full" title="" />
        </motion.div>

        <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-44 sm:pb-56 lg:pt-24 lg:pb-32">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="max-w-[13ch] font-display text-[2.6rem] leading-[1.05] font-bold text-wine sm:text-6xl lg:text-7xl"
          >
            Почни свій шлях до впевненого водіння
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cocoa/85">
              Курси водіння в Києві з інструктором, який приїде до тебе. Пальне та всі витратні
              матеріали вже у вартості.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection(SECTION_IDS.courses)}
                className="cursor-pointer rounded-2xl bg-wine px-7 py-4 text-lg font-bold text-cream transition-colors hover:bg-wine-700"
              >
                Обрати курс
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(SECTION_IDS.form)}
                className="cursor-pointer rounded-2xl border-2 border-wine px-7 py-4 text-lg font-bold text-wine transition-colors hover:bg-wine hover:text-cream"
              >
                Залишити заявку
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COURSES */}
      <section id={SECTION_IDS.courses} className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold text-wine sm:text-5xl">
            Обирай свій курс
          </h2>
          <p className="mt-3 max-w-md text-cocoa/80">
            Пʼять програм під різні цілі. Обери ту, що підходить.
          </p>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto scroll-smooth px-5 pb-4 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-3 lg:overflow-visible">
          {courses.map((course, index) => {
            const style = CARD_STYLES[index % CARD_STYLES.length]
            return (
              <article
                key={course.code}
                className={`flex w-[80vw] max-w-sm shrink-0 snap-center flex-col rounded-[2rem] p-7 sm:w-[22rem] lg:w-auto lg:max-w-none ${style.card}`}
              >
                <h3 className="font-display text-3xl leading-tight font-bold break-words">
                  {course.code}
                </h3>
                <p className="mt-1 font-semibold">{course.title}</p>
                <p className={`mt-4 text-sm leading-relaxed ${style.muted}`}>
                  {course.description}
                </p>

                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-latin text-5xl font-semibold">{course.hours}</span>
                  <span className={style.muted}>годин водіння</span>
                </p>

                <ul className="mt-5 flex flex-col gap-2 text-sm">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0" strokeWidth={3} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <p>
                    <span className="font-latin text-2xl font-semibold">{course.price}</span>{' '}
                    <span className={`text-sm ${style.muted}`}>грн</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => chooseCourse(course.code)}
                    className={`cursor-pointer rounded-full px-5 py-3 text-sm font-bold transition-transform hover:scale-105 ${style.button}`}
                  >
                    Обрати
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <h2 className="max-w-lg font-display text-4xl font-bold text-wine sm:text-5xl">
          Чому з нами спокійно
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {advantages.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sun text-wine">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-wine">{title}</h3>
                <p className="mt-1 text-cocoa/80">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* STEPS: a real sequence, so numbered */}
      <section id={SECTION_IDS.steps} className="mx-auto max-w-6xl px-5 pb-16 lg:pb-24">
        <h2 className="font-display text-4xl font-bold text-wine sm:text-5xl">Як почати</h2>
        <ol className="relative mt-10 grid gap-8 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-5 lg:flex-col">
              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-12 left-6 h-[calc(100%-1rem)] border-l-2 border-dashed border-wine/30 lg:top-6 lg:left-14 lg:h-0 lg:w-[calc(100%-2rem)] lg:border-t-2 lg:border-l-0"
                />
              )}
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-wine font-latin text-lg font-semibold text-cream">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-wine">{step.title}</h3>
                <p className="mt-1 text-cocoa/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* LEAD FORM */}
      <section id={SECTION_IDS.form} className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-[2.5rem] bg-wine px-6 py-12 text-cream sm:px-10 lg:grid-cols-2 lg:p-16">
          <div>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Залиш заявку, і ми передзвонимо
            </h2>
            <p className="mt-4 max-w-sm text-cream/80">
              Розповімо про курси, відповімо на питання і підберемо зручний час першого заняття.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-sun underline-offset-4 hover:underline"
            >
              <InstagramIcon className="size-5" />
              Або напиши нам в Instagram
            </a>
          </div>
          <LeadForm theme={formTheme} />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-cocoa/80 sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-10 w-auto text-wine" />
        <div className="flex flex-col gap-2 sm:items-end">
          <a
            href={contacts.phoneHref ?? undefined}
            className="flex items-center gap-2 font-semibold text-wine"
          >
            <Phone className="size-4" />
            {contacts.phone}
          </a>
          <p>
            Автошкола, {contacts.city}. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  )
}

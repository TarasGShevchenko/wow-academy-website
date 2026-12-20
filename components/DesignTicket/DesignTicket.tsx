'use client'

import { Phone } from 'lucide-react'

import { INSTAGRAM_DM_URL, INSTAGRAM_URL, SECTION_IDS } from '@/constants'
import { advantages, contacts, courses, steps } from '@/data'
import { useLead } from '@/context'
import { scrollToSection } from '@/utils'
import { ExternalLink, InstagramIcon, LeadForm, LeadFormTheme, Logo } from '@/components/common'

import { PddQuiz } from './PddQuiz'

// Option 6, "Білет ПДР": road-sign yellow with heavy type. The loud element is a three-question
// rules-of-the-road quiz on the first screen that ends with a sign-up button.

const formTheme: LeadFormTheme = {
  label: 'text-cream/70',
  input:
    'rounded-md border-4 border-transparent bg-cream-50 px-4 py-3 text-cocoa placeholder:text-cocoa/40 focus:border-sun',
  inputError: 'border-red-400!',
  chip: 'rounded-md border-2 border-cream/30 px-3.5 py-2 text-cream hover:border-sun',
  chipActive: 'rounded-md border-2 border-sun bg-sun px-3.5 py-2 text-cocoa',
  selectIcon: 'text-cocoa',
  button: 'rounded-md bg-sun py-4 text-lg text-cocoa hover:bg-cream',
  error: 'text-red-300',
  successIcon: 'bg-sun text-cocoa',
  successTitle: 'text-cream',
  successText: 'text-cream/75',
  successButton: 'text-sun',
}

export function DesignTicket() {
  const { chooseCourse } = useLead()

  return (
    <div data-design="ticket" className="min-h-screen bg-sun text-cocoa">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-cocoa">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" aria-label="На початок сторінки">
            <Logo className="h-9 w-auto text-sun" title="wow.academy — на початок" />
          </a>
          <div className="flex items-center gap-2">
            <ExternalLink
              href={INSTAGRAM_URL}
              aria-label="Instagram"
              className="flex size-10 items-center justify-center text-sun"
            >
              <InstagramIcon className="size-5" />
            </ExternalLink>
            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.form)}
              className="cursor-pointer rounded-md bg-sun px-4 py-2.5 text-sm font-bold text-cocoa"
            >
              Записатися
            </button>
          </div>
        </div>
      </header>

      {/* HERO + QUIZ */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-8 pb-14 lg:grid-cols-[1fr_30rem] lg:items-center lg:gap-16 lg:pt-16 lg:pb-24">
        <div>
          <h1 className="text-[2.6rem] leading-[0.95] font-black tracking-tight sm:text-7xl">
            Знаєш ПДР? Перевір за хвилину.
          </h1>
          <p className="mt-5 max-w-md text-lg text-cocoa/80">
            Три питання з реального іспиту. А потім навчимо застосовувати правила за кермом.
          </p>
        </div>
        <PddQuiz onSignUp={() => scrollToSection(SECTION_IDS.form)} />
      </section>

      {/* COURSES: sign plates */}
      <section id={SECTION_IDS.courses} className="border-t-4 border-cocoa bg-cream-50">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Курси водіння</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li
                key={course.code}
                className="flex flex-col rounded-lg border-4 border-cocoa bg-white p-6"
              >
                <h3 className="text-2xl font-black break-words">{course.code}</h3>
                <p className="mt-1 font-semibold text-wine">{course.title}</p>
                <p className="mt-3 flex-1 text-sm text-cocoa/75">{course.description}</p>
                <div className="mt-6 flex items-end justify-between gap-4 border-t-2 border-dashed border-cocoa/25 pt-4">
                  <p className="font-latin text-sm">
                    <span className="text-2xl font-semibold">{course.hours}</span> год
                    <span className="mx-2 text-cocoa/30">/</span>
                    <span className="text-2xl font-semibold whitespace-nowrap">
                      {course.price}
                    </span>{' '}
                    <span className="font-sans">грн</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => chooseCourse(course.code)}
                  className="mt-4 cursor-pointer rounded-md bg-cocoa py-3 font-bold text-sun transition-colors hover:bg-wine"
                >
                  Обрати
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ADVANTAGES: warning-sign diamonds */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 sm:flex-col">
              <span className="flex size-14 shrink-0 rotate-45 items-center justify-center rounded-md border-4 border-cocoa bg-sun">
                <Icon className="size-6 -rotate-45" />
              </span>
              <div>
                <h3 className="text-lg font-black">{title}</h3>
                <p className="mt-1 text-cocoa/80">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* STEPS */}
      <section id={SECTION_IDS.steps} className="mx-auto max-w-6xl px-5 pb-16 lg:pb-24">
        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Як записатися</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-lg bg-cocoa p-5 text-cream">
              <span className="flex size-10 items-center justify-center rounded-md bg-sun font-latin text-lg font-semibold text-cocoa">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-1 text-sm text-cream/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* LEAD FORM */}
      <section id={SECTION_IDS.form} className="bg-cocoa text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-sun sm:text-6xl">
              Теорія є. Час до практики.
            </h2>
            <p className="mt-4 max-w-sm text-lg text-cream/75">
              Залиш номер, і ми передзвонимо, щоб підібрати курс і час.
            </p>
            <ExternalLink
              href={INSTAGRAM_DM_URL}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-sun"
            >
              <InstagramIcon className="size-5" />
              Або напиши нам у Direct
            </ExternalLink>
          </div>
          <LeadForm theme={formTheme} submitLabel="Записатися" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#3d1207] text-cream/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Logo className="h-10 w-auto text-sun" />
          <div className="flex flex-col gap-2 sm:items-end">
            <a
              href={contacts.phoneHref ?? undefined}
              className="flex items-center gap-2 font-semibold text-cream"
            >
              <Phone className="size-4" />
              {contacts.phone}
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

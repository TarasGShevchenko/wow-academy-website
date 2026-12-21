'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Phone, UserRound } from 'lucide-react'

import { INSTAGRAM_DM_URL, INSTAGRAM_URL, SECTION_IDS } from '@/constants'
import { advantages, COMMON_FEATURES, contacts, courses, HOUR_PRICE, steps } from '@/data'
import { useLead } from '@/context'
import {
  ExternalLink,
  InstagramIcon,
  LeadForm,
  LeadFormTheme,
  Logo,
  LogoMark,
} from '@/components/common'

// Option 4, "Посвідчення": form-first. The form is on the first screen, next to a driver's
// licence mock-up that fills in with the name and course as they are typed.

const formTheme: LeadFormTheme = {
  label: 'text-cocoa/70',
  input:
    'rounded-xl border-2 border-cocoa/15 bg-white px-4 py-3.5 text-cocoa placeholder:text-cocoa/35 focus:border-wine',
  inputError: 'border-red-500!',
  chip: 'rounded-lg bg-sky-100 px-3.5 py-2 text-cocoa hover:bg-sky',
  chipActive: 'rounded-lg bg-wine px-3.5 py-2 text-cream',
  selectIcon: 'text-cocoa',
  button: 'rounded-xl bg-wine py-4 text-lg text-cream hover:bg-wine-700',
  error: 'text-red-600',
  successIcon: 'bg-sky text-wine',
  successTitle: 'text-wine',
  successText: 'text-cocoa/75',
  successButton: 'text-wine',
}

function LicenseField({ index, label, value }: { index: string; label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[0.6rem] text-cocoa/55 sm:text-xs">
        <span className="font-latin">{index}.</span> {label}
      </p>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.p
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="truncate text-sm font-bold text-cocoa uppercase sm:text-base"
        >
          {value}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

function LicenseCard({ name, course }: { name: string; course: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -9, y: 30 }}
      animate={{ opacity: 1, rotate: -3, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-[1.586] w-full max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-cream-50 to-sky p-4 shadow-[0_20px_50px_-20px_rgba(83,24,9,0.45)] ring-1 ring-cocoa/10 sm:p-6"
      aria-label="Макет посвідчення водія"
      role="img"
    >
      {/* fine guilloche-like lines, as on real documents */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_80%_120%,transparent_0_10px,rgba(101,7,34,0.06)_10px_11px)]"
      />
      <LogoMark className="absolute -right-6 -bottom-6 w-40 text-wine/10 sm:w-56" title="" />

      <div className="relative flex items-center gap-2">
        <span className="rounded bg-wine px-1.5 py-0.5 font-latin text-xs font-semibold text-cream">
          UA
        </span>
        <p className="text-xs font-bold tracking-wide text-wine sm:text-sm">ПОСВІДЧЕННЯ ВОДІЯ</p>
      </div>

      <div className="relative mt-3 grid grid-cols-[30%_1fr] gap-4 sm:mt-5">
        <div className="flex aspect-[3/4] items-end justify-center overflow-hidden rounded-lg bg-cocoa/10">
          <UserRound className="size-4/5 text-cocoa/25" strokeWidth={1.25} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2.5">
          <LicenseField index="1" label="Імʼя" value={name.trim() || 'Твоє імʼя'} />
          <LicenseField index="9" label="Категорія" value="B" />
          <LicenseField index="12" label="Курс" value={course || 'Обери нижче'} />
          <LicenseField index="8" label="Автошкола" value="wow.academy" />
        </div>
      </div>
    </motion.div>
  )
}

export function DesignLicense() {
  const { course, chooseCourse } = useLead()
  const [name, setName] = useState('')

  return (
    <div data-design="license" className="min-h-screen bg-white text-cocoa">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-cocoa/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" aria-label="На початок сторінки">
            <Logo className="h-9 w-auto text-wine" title="wow.academy — на початок" />
          </a>
          <ExternalLink
            href={INSTAGRAM_URL}
            aria-label="Instagram"
            className="flex size-10 items-center justify-center rounded-full text-wine hover:bg-wine/10"
          >
            <InstagramIcon className="size-5" />
          </ExternalLink>
        </div>
      </header>

      {/* HERO = FORM */}
      <section
        id={SECTION_IDS.form}
        className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-16 lg:pb-24"
      >
        <div>
          <h1 className="text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-wine sm:text-5xl">
            Запишись на водіння за пів хвилини
          </h1>
          <p className="mt-3 max-w-md text-cocoa/75">
            Імʼя, телефон і курс. Ми передзвонимо й підберемо час першого заняття.
          </p>
          <div className="mt-8 px-1">
            <LicenseCard name={name} course={course} />
          </div>
        </div>

        <div className="rounded-3xl bg-cream-50 p-5 ring-1 ring-cocoa/10 sm:p-8">
          <LeadForm theme={formTheme} onNameChange={setName} submitLabel="Записатися" />
          <ExternalLink
            href={INSTAGRAM_DM_URL}
            className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-wine"
          >
            <InstagramIcon className="size-4" />
            Зручніше написати? Ми в Direct
          </ExternalLink>
        </div>
      </section>

      {/* COURSES: a compact table */}
      <section id={SECTION_IDS.courses} className="bg-sky-100 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-extrabold tracking-tight text-wine sm:text-4xl">Курси</h2>
          <p className="mt-2 text-cocoa/75">
            Пальне, витратні матеріали й подача авто входять у кожен.
          </p>

          <ul className="mt-8 overflow-hidden rounded-2xl bg-white ring-1 ring-cocoa/10">
            {courses.map((item) => (
              <li key={item.code} className="border-b border-cocoa/10 last:border-b-0">
                <button
                  type="button"
                  onClick={() => chooseCourse(item.code)}
                  className={`group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-5 text-left transition-colors hover:bg-cream-50 sm:grid-cols-[14rem_1fr_auto_auto] sm:px-8 ${
                    course === item.code ? 'bg-cream-50' : ''
                  }`}
                >
                  <span className="text-lg font-extrabold text-wine">{item.code}</span>
                  <span className="text-right font-latin font-semibold whitespace-nowrap sm:order-3">
                    {item.price} <span className="font-sans text-sm text-cocoa/60">грн</span>
                  </span>
                  <span className="text-sm text-cocoa/75 sm:order-2 sm:text-base">
                    {item.title},{' '}
                    <span className="whitespace-nowrap">
                      <span className="font-latin">{item.hours}</span> год
                    </span>
                    {item.features
                      .filter((feature) => !COMMON_FEATURES.includes(feature))
                      .map((feature) => (
                        <span key={feature} className="block text-cocoa/60">
                          {feature}
                        </span>
                      ))}
                  </span>
                  <span className="flex items-center justify-end gap-1 text-sm font-semibold text-wine sm:order-4">
                    {course === item.code ? 'Обрано' : 'Обрати'}
                    <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-cocoa/75">
            Потрібно лише кілька занять? Окрема година водіння:{' '}
            <span className="font-latin font-semibold text-cocoa">{HOUR_PRICE}</span> грн.
          </p>
        </div>
      </section>

      {/* ADVANTAGES + STEPS */}
      <section className="mx-auto grid max-w-6xl gap-16 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-wine sm:text-4xl">
            Що ти отримаєш
          </h2>
          <ul className="mt-8 flex flex-col gap-6">
            {advantages.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-0.5 size-6 shrink-0 text-wine" />
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-cocoa/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div id={SECTION_IDS.steps}>
          <h2 className="text-3xl font-extrabold tracking-tight text-wine sm:text-4xl">
            Що буде далі
          </h2>
          <ol className="mt-8 flex flex-col gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky font-latin text-sm font-semibold">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="mt-1 text-cocoa/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cocoa/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-cocoa/70 sm:flex-row sm:items-center sm:justify-between">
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
              {contacts.city}, © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

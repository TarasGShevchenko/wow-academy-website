'use client'

import { ReactNode, UIEvent, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronUp, Phone } from 'lucide-react'

import { INSTAGRAM_DM_URL, INSTAGRAM_URL, SECTION_IDS } from '@/constants'
import { advantages, contacts, courses, steps } from '@/data'
import { useLead } from '@/context'
import { scrollToSection } from '@/utils'
import {
  ExternalLink,
  InstagramIcon,
  LeadForm,
  LeadFormTheme,
  Logo,
  LogoMark,
} from '@/components/common'

// Option 5, "Сторіс": the page behaves like Instagram Stories, where its visitors come from:
// full-screen slides snapping one by one, progress bars on top, one color per slide.

const SLIDE_COUNT = 5

const formTheme: LeadFormTheme = {
  label: 'text-cream/70',
  input:
    'rounded-2xl border-2 border-transparent bg-cream-50 px-4 py-3.5 text-cocoa placeholder:text-cocoa/40 focus:border-sun',
  inputError: 'border-red-400!',
  chip: '',
  chipActive: '',
  selectIcon: 'text-cocoa',
  button: 'rounded-2xl bg-sun py-4 text-lg text-cocoa hover:bg-cream',
  error: 'text-red-300',
  successIcon: 'bg-sun text-cocoa',
  successTitle: 'font-display text-cream',
  successText: 'text-cream/75',
  successButton: 'text-sun',
}

function Slide({
  index,
  id,
  className,
  children,
}: {
  index: number
  id?: string
  className: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      data-slide={index}
      className={`relative flex min-h-[100svh] snap-start snap-always scroll-mt-0 flex-col justify-center px-6 pt-24 pb-12 ${className}`}
    >
      <div className="mx-auto w-full max-w-md">{children}</div>
    </section>
  )
}

export function DesignStories() {
  const { chooseCourse } = useLead()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [activeCourse, setActiveCourse] = useState(0)

  // Which slide fills most of the screen → progress bars
  useEffect(() => {
    const root = scrollerRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.slide))
        })
      },
      { root, threshold: 0.55 }
    )
    root.querySelectorAll('[data-slide]').forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [])

  const onCoursesScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    setActiveCourse(Math.round(el.scrollLeft / (el.scrollWidth / courses.length)))
  }

  return (
    <div data-design="stories" className="fixed inset-0 bg-wine-900 text-cream">
      {/* STORY HEADER: progress bars + account row */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/50 to-transparent px-3 pt-[max(0.6rem,env(safe-area-inset-top))] pb-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">
        <div className="mx-auto max-w-md">
          <div className="flex gap-1" aria-hidden>
            {Array.from({ length: SLIDE_COUNT }, (_, index) => (
              <span key={index} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
                <motion.span
                  className="block h-full bg-white"
                  initial={false}
                  animate={{ width: index <= active ? '100%' : '0%' }}
                  transition={{ duration: index === active ? 0.5 : 0.2 }}
                />
              </span>
            ))}
          </div>
          <div className="pointer-events-auto mt-3 flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-wine ring-2 ring-sun">
              <LogoMark className="w-6 text-sun" title="" />
            </span>
            <span className="text-sm font-bold text-white">wow.academy.kyiv</span>
            <ExternalLink
              href={INSTAGRAM_URL}
              aria-label="Instagram"
              className="ml-auto flex size-9 items-center justify-center text-white"
            >
              <InstagramIcon className="size-5" />
            </ExternalLink>
          </div>
        </div>
      </header>

      <div
        ref={scrollerRef}
        className="h-[100svh] snap-y snap-mandatory overflow-y-auto overscroll-contain"
      >
        {/* 1. HERO */}
        <Slide index={0} className="bg-wine">
          <Logo className="w-48 text-cream" />
          <h1 className="mt-8 font-display text-[2.2rem] leading-[1.08] font-bold sm:text-5xl">
            Почни свій шлях до впевненого водіння разом із WOW
          </h1>
          <p className="mt-5 text-lg text-cream/75">
            Курси водіння в Києві. Інструктор приїде до тебе.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection(SECTION_IDS.form)}
            className="mt-8 w-full cursor-pointer rounded-2xl bg-sun py-4 text-lg font-bold text-cocoa"
          >
            Записатися
          </button>
          <motion.p
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col items-center text-sm text-cream/60"
          >
            <ChevronUp className="size-5" />
            Гортай вгору
          </motion.p>
        </Slide>

        {/* 2. WHAT'S INCLUDED */}
        <Slide index={1} className="bg-sun text-cocoa">
          <h2 className="font-display text-4xl leading-tight font-bold">У кожному курсі</h2>
          <ul className="mt-8 flex flex-col gap-6">
            {advantages.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cocoa text-sun">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-cocoa/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Slide>

        {/* 3. COURSES: swipe sideways inside the slide */}
        <Slide index={2} id={SECTION_IDS.courses} className="bg-sky text-cocoa">
          <h2 className="font-display text-4xl font-bold">5 курсів</h2>
          <p className="mt-2 text-cocoa/75">Гортай вбік і обирай свій.</p>
          <div
            onScroll={onCoursesScroll}
            className="-mx-6 mt-6 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-6"
          >
            {courses.map((course) => (
              <article
                key={course.code}
                className="flex w-[85%] shrink-0 snap-center flex-col rounded-3xl bg-cream-50 p-6"
              >
                <h3 className="font-display text-3xl font-bold break-words text-wine">
                  {course.code}
                </h3>
                <p className="mt-1 font-semibold">{course.title}</p>
                <p className="mt-3 text-sm text-cocoa/75">{course.description}</p>
                <div className="mt-5 flex gap-8">
                  <p>
                    <span className="block font-latin text-3xl font-semibold">{course.hours}</span>
                    <span className="text-xs text-cocoa/60">годин</span>
                  </p>
                  <p>
                    <span className="block font-latin text-3xl font-semibold whitespace-nowrap">
                      {course.price}
                    </span>
                    <span className="text-xs text-cocoa/60">гривень</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => chooseCourse(course.code)}
                  className="mt-6 cursor-pointer rounded-2xl bg-wine py-3.5 font-bold text-cream"
                >
                  Обрати {course.code}
                </button>
              </article>
            ))}
          </div>
          <div className="mt-5 flex justify-center gap-1.5" aria-hidden>
            {courses.map((course, index) => (
              <span
                key={course.code}
                className={`h-1.5 rounded-full transition-all ${index === activeCourse ? 'w-5 bg-cocoa' : 'w-1.5 bg-cocoa/30'}`}
              />
            ))}
          </div>
        </Slide>

        {/* 4. STEPS */}
        <Slide index={3} id={SECTION_IDS.steps} className="bg-cream text-cocoa">
          <h2 className="font-display text-4xl font-bold text-wine">Як почати</h2>
          <ol className="mt-8 flex flex-col gap-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-wine font-latin font-semibold text-cream">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-cocoa/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Slide>

        {/* 5. FORM + footer */}
        <Slide index={4} id={SECTION_IDS.form} className="bg-cocoa">
          <h2 className="font-display text-4xl font-bold">Залиш заявку</h2>
          <p className="mt-2 mb-6 text-cream/75">Передзвонимо й підберемо час першого заняття.</p>
          <LeadForm theme={formTheme} courseStyle="select" submitLabel="Записатися" />
          <ExternalLink
            href={INSTAGRAM_DM_URL}
            className="mt-6 flex items-center justify-center gap-2 font-semibold text-sun"
          >
            <InstagramIcon className="size-5" />
            Або напиши нам у Direct
          </ExternalLink>
          <div className="mt-10 flex items-center justify-between border-t border-cream/15 pt-5 text-xs text-cream/60">
            <a href={contacts.phoneHref ?? undefined} className="flex items-center gap-1.5">
              <Phone className="size-3.5" />
              {contacts.phone}
            </a>
            <span>
              {contacts.city}, © {new Date().getFullYear()}
            </span>
          </div>
        </Slide>
      </div>
    </div>
  )
}

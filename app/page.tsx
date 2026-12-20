import type { Metadata } from 'next'
import Link from 'next/link'

import { designs } from '@/constants'
import { Logo } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  ...getPageMetadata({ path: '/', title: 'Варіанти дизайну — WOW Academy' }),
  robots: { index: false, follow: false },
}

// Temporary picker for the client. Replaced by the chosen design.
export default function Home() {
  return (
    <main className="min-h-screen bg-wine-900 px-5 py-14 text-cream sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Logo className="h-14 w-auto text-cream" />
        <h1 className="mt-12 font-display text-4xl font-bold sm:text-5xl">
          Шість варіантів дизайну
        </h1>
        <p className="mt-4 max-w-xl text-lg text-cream/75">
          Відкрий кожен на телефоні та поклацай: курси, форма заявки, анімації вже працюють. Фото,
          ціни й контакти поки умовні. Перемикатися між варіантами можна кнопкою внизу зліва.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {designs.map((design, index) => (
            <li key={design.href}>
              <Link
                href={design.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-wine transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-sun"
              >
                <div className="flex h-36" aria-hidden>
                  {design.colors.map((color, colorIndex) => (
                    <span
                      key={color}
                      className={colorIndex === 0 ? 'flex-[3]' : 'flex-1'}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-latin text-sm text-cream/60">Варіант {index + 1}</p>
                  <h2 className="mt-1 font-display text-2xl font-bold">{design.name}</h2>
                  <p className="mt-3 flex-1 text-cream/75">{design.description}</p>
                  <span className="mt-6 inline-block self-start rounded-full bg-sun px-5 py-2.5 font-bold text-wine-900">
                    Відкрити
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

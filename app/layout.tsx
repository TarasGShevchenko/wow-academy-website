import type { Metadata, Viewport } from 'next'
import { Comfortaa, Montserrat, Sora } from 'next/font/google'

import './globals.css'
import { SITE_NAME } from '@/constants'
import { LeadProvider } from '@/context'
import { Analytics, MotionProvider } from '@/components'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, getStructuredData } from '@/utils'

const montserrat = Montserrat({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const comfortaa = Comfortaa({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-comfortaa',
  display: 'swap',
})

// Latin only: Sora has no Cyrillic glyphs
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'автошкола Київ',
    'курси водіння Київ',
    'уроки водіння',
    'інструктор з водіння',
    'водіння з інструктором',
    'маршрути ТСЦ',
    'підготовка до іспиту в ТСЦ',
    'паркування з інструктором',
    'впевнене водіння по місту',
    'WOW Academy',
    'wow.academy',
  ],
  authors: [{ name: SITE_NAME }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL!),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#650722',
  // Lets env(safe-area-inset-*) work, so fixed bottom bars clear the iPhone home indicator
  viewportFit: 'cover',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="uk"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${comfortaa.variable} ${sora.variable} scroll-smooth`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }}
        />
        <MotionProvider>
          <LeadProvider>{children}</LeadProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'

import { SITE_NAME } from '@/constants'
import { courses } from '@/data'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export const DEFAULT_TITLE = 'WOW Academy — курси водіння в Києві'
export const DEFAULT_DESCRIPTION =
  'Почни свій шлях до впевненого водіння разом із WOW: повний курс з реєстрацією, впевнена їзда по місту, маршрути ТСЦ та паркування. Подача авто до тебе, всі витратні матеріали включено.'

// A page that sets `openGraph` replaces the layout's whole object,
// so every route builds its own from these shared fields.
export const getPageMetadata = ({
  path,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
}: {
  path: string
  title?: string
  description?: string
}): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    url: path,
    title,
    description,
    siteName: SITE_NAME,
    images: [{ url: '/img/og.png', width: 1200, height: 630, alt: SITE_NAME }],
    locale: 'uk_UA',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
})

// JSON-LD for Google's local results. Phone and address are added once they are known.
export const getStructuredData = () => {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['DrivingSchool', 'LocalBusiness'],
        '@id': `${BASE_URL}/#school`,
        name: SITE_NAME,
        url: BASE_URL,
        logo: `${BASE_URL}/icon.png`,
        image: `${BASE_URL}/img/og.png`,
        description: DEFAULT_DESCRIPTION,
        areaServed: { '@type': 'City', name: 'Київ' },
        sameAs: instagramUrl ? [instagramUrl] : [],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Курси водіння',
          itemListElement: courses.map((course) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Course', name: `${course.code} — ${course.title}` },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: SITE_NAME,
        inLanguage: 'uk-UA',
        publisher: { '@id': `${BASE_URL}/#school` },
      },
    ],
  }
}

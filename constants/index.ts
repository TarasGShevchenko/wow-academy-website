// Imported by next.config.ts too: keep this file free of `@/` imports

export const SITE_NAME = 'WOW Academy'

// Site origin for metadata, sitemap and JSON-LD (server side only). NEXT_PUBLIC_BASE_URL wins;
// without it a Vercel build uses the project's production domain, a local build localhost.
export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
export const BRAND = 'wow.academy'

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/wow.academy.kyiv/'

// Opens a Direct chat with the school in the Instagram app
export const INSTAGRAM_DM_URL = 'https://ig.me/m/wow.academy.kyiv'

// The real domain, without protocol or www. Only it (and www.) may be indexed; every other host
// (localhost, *.vercel.app, previews) gets `X-Robots-Tag: noindex` and analytics stay off there.
export const PRODUCTION_HOST: string | null = 'wow-academy.com.ua'

export const SECTION_IDS = {
  courses: 'courses',
  steps: 'steps',
  form: 'form',
} as const

// Course codes exactly as in the old Google Form, so leads read the same in Telegram
export const OTHER_COURSE = 'Інше'

// Design options shown to the client. Delete together with app/v* once one is chosen.
export const designs = [
  {
    href: '/v1',
    name: 'Кремовий',
    description:
      'Світлий і мʼякий: кремовий фон, бордові акценти, заокруглені форми як у логотипі.',
    colors: ['#FBF8E6', '#650722', '#FFE38B'],
  },
  {
    href: '/v2',
    name: 'Бордо',
    description:
      'Темний і преміальний: глибокий бордо, великі заголовки, курси списком-акордеоном.',
    colors: ['#2A0610', '#EFEAB3', '#FFE38B'],
  },
  {
    href: '/v3',
    name: 'Дорога',
    description:
      'Яскравий і грайливий: блакитний, мотив дороги з логотипу, підбір курсу за 2 кроки.',
    colors: ['#9CD4FC', '#531809', '#650722'],
  },
  {
    href: '/v4',
    name: 'Посвідчення',
    description:
      'Форма одразу на першому екрані: імʼя й курс зʼявляються на макеті посвідчення водія.',
    colors: ['#FFFFFF', '#9CD4FC', '#650722'],
  },
  {
    href: '/v5',
    name: 'Сторіс',
    description:
      'Сторінка як Stories в Instagram: повноекранні слайди, смужки прогресу, гортаєш пальцем.',
    colors: ['#650722', '#FFE38B', '#9CD4FC'],
  },
  {
    href: '/v6',
    name: 'Білет ПДР',
    description:
      'Жовтий, як дорожній знак: на першому екрані три питання з ПДР, потім запис на водіння.',
    colors: ['#FFE38B', '#531809', '#650722'],
  },
] as const

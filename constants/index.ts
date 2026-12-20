// Imported by next.config.ts too: keep this file free of `@/` imports

export const SITE_NAME = 'WOW Academy'
export const BRAND = 'wow.academy'

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/wow.academy.kyiv/'

// The real domain, without protocol or www, e.g. 'wowacademy.com.ua'. Until it is set every host
// (localhost, *.vercel.app) gets `X-Robots-Tag: noindex` and analytics stay off.
export const PRODUCTION_HOST: string | null = null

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
] as const

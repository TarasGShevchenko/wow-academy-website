import { CalendarClock, Car, Fuel, UserRoundCheck } from 'lucide-react'

import { AdvantageType, CourseType, StepType } from '@/types'

// Hours and prices from the client (2026-12-21). Codes come from the old Google Form.
// Features every course has; design 4 shows only the ones beyond these.
export const COMMON_FEATURES = ['Всі витратні матеріали', 'Подача авто до тебе']

export const courses: CourseType[] = [
  {
    code: 'FULL',
    title: 'Повний курс з реєстрацією',
    description: 'Від першого заняття до посвідчення: навчання водінню разом з реєстрацією.',
    hours: '40',
    price: '42 000',
    features: ['Теорія офлайн або онлайн', ...COMMON_FEATURES],
  },
  {
    code: 'STANDARD',
    title: 'Впевнена їзда по місту',
    description: 'Водіння для тих, хто хоче спокійно і впевнено їздити в міському трафіку.',
    hours: '20',
    price: '20 000',
    features: COMMON_FEATURES,
  },
  {
    code: 'БАЗА',
    title: 'Відпрацювання навичок',
    description: 'Водіння для відпрацювання базових навичок керування авто.',
    hours: '10',
    price: '11 000',
    features: COMMON_FEATURES,
  },
  {
    code: 'МАРШРУТИ ТСЦ',
    title: 'Підготовка до іспиту',
    description:
      'Водіння екзаменаційними маршрутами з поясненнями та розбором усіх ключових моментів для успішного складання іспиту.',
    hours: '8',
    price: '9 600',
    features: COMMON_FEATURES,
  },
  {
    code: 'ПАРКОВКА',
    title: 'Всі види паркування',
    description:
      'Паралельне, перпендикулярне, заднім ходом: відпрацьовуємо кожен вид до автоматизму.',
    hours: '6',
    price: '7 200',
    features: COMMON_FEATURES,
  },
]

// A single lesson outside the courses; leads pick OTHER_COURSE in the form
export const HOUR_PRICE = '1 200'

// PLACEHOLDERS except the first two, which are on the old site
export const advantages: AdvantageType[] = [
  {
    icon: Fuel,
    title: 'Всі витратні матеріали',
    text: 'Пальне та все необхідне вже входить у вартість курсу.',
  },
  {
    icon: Car,
    title: 'Подача авто до тебе',
    text: 'Інструктор приїде туди, де тобі зручно почати заняття.',
  },
  {
    icon: UserRoundCheck,
    title: 'Спокійні інструктори',
    text: 'Пояснюємо кожну дію без крику і поспіху.',
  },
  {
    icon: CalendarClock,
    title: 'Зручний графік',
    text: 'Підбираємо час занять під твій розклад.',
  },
]

export const steps: StepType[] = [
  { title: 'Залиш заявку', text: 'Заповни коротку форму: імʼя, телефон і курс, що цікавить.' },
  { title: 'Отримай дзвінок', text: 'Менеджер звʼяжеться, відповість на питання і підбере час.' },
  { title: 'Сідай за кермо', text: 'Інструктор приїде за тобою, і перше заняття вже почнеться.' },
  { title: 'Їдь впевнено', text: 'Проходиш курс і їздиш так, що кажуть: WOW.' },
]

// Phone from the client (2026-12-22)
export const contacts = {
  phone: '+380 98 702 03 22',
  phoneHref: 'tel:+380987020322' as string | null,
  phoneE164: '+380987020322',
  city: 'Київ',
}

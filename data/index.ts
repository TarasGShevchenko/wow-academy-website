import { CalendarClock, Car, Fuel, UserRoundCheck } from 'lucide-react'

import { AdvantageType, CourseType, StepType } from '@/types'

// PLACEHOLDERS: hours ('ХХ') and prices ('Х ХХХ') are not known yet, only БАЗА = 10 hours.
// Codes and descriptions come from the old Google Site and Form.
const BASE_FEATURES = ['Всі витратні матеріали', 'Подача авто до тебе']

export const courses: CourseType[] = [
  {
    code: 'FULL',
    title: 'Повний курс водіння',
    description: 'Від першого заняття до посвідчення: навчання водінню разом з реєстрацією.',
    hours: 'ХХ',
    price: 'Х ХХХ',
    features: ['Реєстрація включена', ...BASE_FEATURES],
  },
  {
    code: 'STANDARD',
    title: 'Впевнена їзда по місту',
    description: 'Водіння для тих, хто хоче спокійно і впевнено їздити в міському трафіку.',
    hours: 'ХХ',
    price: 'Х ХХХ',
    features: BASE_FEATURES,
  },
  {
    code: 'БАЗА',
    title: 'Відпрацювання навичок',
    description: 'Водіння для відпрацювання базових навичок керування авто.',
    hours: '10',
    price: 'Х ХХХ',
    features: BASE_FEATURES,
  },
  {
    code: 'МАРШРУТИ ТСЦ',
    title: 'Підготовка до іспиту',
    description:
      'Водіння екзаменаційними маршрутами з розбором і поясненням усіх ключових моментів.',
    hours: 'ХХ',
    price: 'Х ХХХ',
    features: BASE_FEATURES,
  },
  {
    code: 'ПАРКОВКА',
    title: 'Всі види паркування',
    description:
      'Паралельне, перпендикулярне, заднім ходом: відпрацьовуємо кожен вид до автоматизму.',
    hours: 'ХХ',
    price: 'Х ХХХ',
    features: BASE_FEATURES,
  },
]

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

// PLACEHOLDERS: real contacts come later
export const contacts = {
  phone: '+380 XX XXX XX XX',
  phoneHref: null as string | null,
  city: 'Київ',
}

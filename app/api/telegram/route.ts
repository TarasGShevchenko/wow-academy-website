import { NextRequest, NextResponse } from 'next/server'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

// The message is sent with parse_mode HTML: unescaped <, > or & make Telegram reject it
const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function POST(req: NextRequest) {
  try {
    const { name, phone, course } = await req.json()

    if (!name || !phone) {
      return NextResponse.json({ success: false, message: 'Заповни всі поля' }, { status: 400 })
    }

    const lines = [
      '<b>Нова заявка WOW Academy!</b>',
      `<b>Імʼя:</b> ${escapeHtml(String(name))}`,
      `<b>Телефон:</b> ${escapeHtml(String(phone))}`,
      `<b>Курс:</b> ${course ? escapeHtml(String(course)) : 'не обрано'}`,
    ]

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: lines.join('\n'),
          parse_mode: 'HTML',
        }),
      }
    )

    if (!telegramResponse.ok) {
      throw new Error('Telegram API error')
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      {
        success: false,
        message: 'Не вдалося надіслати. Спробуй ще раз або напиши нам в Instagram.',
      },
      { status: 500 }
    )
  }
}

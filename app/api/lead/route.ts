import { NextResponse } from "next/server"
import { formatLeadMessage, sendTelegramMessage } from "@/lib/telegram"

type LeadBody = {
  name?: unknown
  phone?: unknown
  message?: unknown
  service?: unknown
  want?: unknown
  source?: unknown
  agree?: unknown
}

function asTrimmedString(value: unknown, max = 500) {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, max)
}

export async function POST(request: Request) {
  let body: LeadBody

  try {
    body = (await request.json()) as LeadBody
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 })
  }

  const name = asTrimmedString(body.name, 120)
  const phone = asTrimmedString(body.phone, 40)
  const message = asTrimmedString(body.message, 2000)
  const service = asTrimmedString(body.service, 80)
  const want = asTrimmedString(body.want, 200)
  const source = asTrimmedString(body.source, 120)
  const agree = body.agree === true

  if (!name || !phone) {
    return NextResponse.json(
      { error: "Укажите имя и телефон" },
      { status: 400 }
    )
  }

  if (!agree) {
    return NextResponse.json(
      { error: "Нужно согласие на обработку персональных данных" },
      { status: 400 }
    )
  }

  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    console.error("Lead API: Telegram env vars missing")
    return NextResponse.json(
      { error: "Приём заявок временно недоступен" },
      { status: 503 }
    )
  }

  try {
    await sendTelegramMessage(
      formatLeadMessage({
        name,
        phone,
        message: message || undefined,
        service: service || undefined,
        want: want || undefined,
        source: source || undefined,
      })
    )
  } catch (error) {
    console.error("Lead API: Telegram send failed", error)
    return NextResponse.json(
      { error: "Не удалось отправить заявку. Попробуйте позвонить." },
      { status: 502 }
    )
  }

  return NextResponse.json({ ok: true })
}

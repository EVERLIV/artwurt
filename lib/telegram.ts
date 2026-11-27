const SERVICE_LABELS: Record<string, string> = {
  pokraska: "покраска",
  otdelka: "техническая отделка",
  hudozhestvennaya: "художественная",
  consult: "консультация / замер",
}

export type TelegramLead = {
  name: string
  phone: string
  message?: string
  service?: string
  want?: string
  source?: string
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

export function formatLeadMessage(lead: TelegramLead) {
  const lines = [
    "<b>Новая заявка · artwurt.</b>",
    "",
    `<b>Имя:</b> ${escapeHtml(lead.name)}`,
    `<b>Телефон:</b> ${escapeHtml(lead.phone)}`,
  ]

  if (lead.service) {
    const label = SERVICE_LABELS[lead.service] ?? lead.service
    lines.push(`<b>Услуга:</b> ${escapeHtml(label)}`)
  }

  if (lead.want) {
    lines.push(`<b>Решение:</b> ${escapeHtml(lead.want)}`)
  }

  if (lead.message) {
    lines.push(`<b>Задача:</b> ${escapeHtml(lead.message)}`)
  }

  if (lead.source) {
    lines.push(`<b>Источник:</b> ${escapeHtml(lead.source)}`)
  }

  return lines.join("\n")
}

export async function sendTelegramMessage(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    throw new Error("TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы")
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  })

  const data = (await res.json().catch(() => null)) as {
    ok?: boolean
    description?: string
  } | null

  if (!res.ok || !data?.ok) {
    throw new Error(data?.description || "Telegram API error")
  }
}

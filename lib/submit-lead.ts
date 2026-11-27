export type LeadPayload = {
  name: string
  phone: string
  message?: string
  service?: string
  want?: string
  source?: string
  agree: boolean
}

export async function submitLead(payload: LeadPayload) {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  const data = (await res.json().catch(() => ({}))) as {
    error?: string
  }

  if (!res.ok) {
    throw new Error(data.error || "Не удалось отправить заявку")
  }
}

/** Ориентиры из прайса: работы без материалов, «от». */

export const estimateServices = [
  {
    id: "pokraska",
    label: "покраска",
    hint: "стены в 2 слоя",
    rate: 400,
    leadService: "pokraska",
  },
  {
    id: "otdelka",
    label: "подготовка",
    hint: "шпаклёвка под покраску",
    rate: 550,
    leadService: "otdelka",
  },
  {
    id: "komplekt",
    label: "подготовка + покраска",
    hint: "полный цикл",
    rate: 950,
    leadService: "pokraska",
  },
  {
    id: "hudozhestvennaya",
    label: "художественная",
    hint: "декоративный эффект",
    rate: 900,
    leadService: "hudozhestvennaya",
  },
] as const

export const estimateScopes = [
  { id: "wall", label: "акцентная стена", m2: 12 },
  { id: "room", label: "комната", m2: 28 },
  { id: "flat1", label: "однушка", m2: 45 },
  { id: "flat2", label: "двушка", m2: 68 },
  { id: "flat3", label: "трёшка", m2: 92 },
  { id: "custom", label: "свой объём", m2: 0 },
] as const

export const estimatePaces = [
  {
    id: "calm",
    label: "спокойно",
    hint: "3–4 недели",
    mult: 1,
  },
  {
    id: "normal",
    label: "обычно",
    hint: "1.5–2 недели",
    mult: 1.08,
  },
  {
    id: "faster",
    label: "быстрее",
    hint: "до 7 дней",
    mult: 1.18,
  },
  {
    id: "rush",
    label: "срочно",
    hint: "2–4 дня",
    mult: 1.28,
  },
] as const

export type EstimateServiceId = (typeof estimateServices)[number]["id"]
export type EstimateScopeId = (typeof estimateScopes)[number]["id"]
export type EstimatePaceId = (typeof estimatePaces)[number]["id"]

function volumeFactor(m2: number) {
  if (m2 >= 80) return 0.92
  if (m2 >= 50) return 0.96
  return 1
}

export function computeEstimate(input: {
  serviceId: EstimateServiceId
  scopeId: EstimateScopeId
  customM2: number
  paceId: EstimatePaceId
}) {
  const service = estimateServices.find((s) => s.id === input.serviceId)!
  const scope = estimateScopes.find((s) => s.id === input.scopeId)!
  const pace = estimatePaces.find((p) => p.id === input.paceId)!

  const m2 =
    input.scopeId === "custom"
      ? Math.max(1, Math.min(400, Math.round(input.customM2) || 0))
      : scope.m2

  const raw = service.rate * m2 * pace.mult * volumeFactor(m2)
  const total = Math.max(0, Math.round(raw / 1000) * 1000)
  const perM2 = m2 > 0 ? Math.round(total / m2) : 0

  return {
    service,
    scope,
    pace,
    m2,
    total,
    perM2,
    ready: input.scopeId !== "custom" || m2 > 0,
  }
}

export function formatRub(value: number) {
  return new Intl.NumberFormat("ru-RU").format(value)
}

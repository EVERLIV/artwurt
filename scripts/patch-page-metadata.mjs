import fs from "node:fs"
import path from "node:path"

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..")

const pages = [
  {
    file: "app/ceny/page.tsx",
    title: "Цены на покраску и отделку в Ярославле",
    description:
      "Прайс на покраску стен, шпаклёвку и художественную покраску в Ярославле. Ориентиры за м², фиксированная смета после бесплатного замера.",
    path: "/ceny",
  },
  {
    file: "app/kontakty/page.tsx",
    title: "Контакты — замер и смета в Ярославле",
    description:
      "Свяжитесь с artwurt.: бесплатный замер покраски и отделки в Ярославле. Телефон, мессенджеры, форма заявки.",
    path: "/kontakty",
  },
  {
    file: "app/raboty/page.tsx",
    title: "Примеры работ — покраска и отделка в Ярославле",
    description:
      "Портфолио: покраска квартир, офисов, баров и магазинов в Ярославле. Художественная отделка и финишная подготовка стен.",
    path: "/raboty",
  },
  {
    file: "app/uslugi/page.tsx",
    title: "Услуги: покраска, отделка, художественная покраска",
    description:
      "Покраска помещений, техническая отделка и художественная покраска в Ярославле. Заказ отдельно или под ключ — от мастеров с опытом 20 лет.",
    path: "/uslugi",
  },
  {
    file: "app/o-nas/page.tsx",
    title: "О нас — мастера покраски с опытом 20 лет",
    description:
      "artwurt.: от уличного граффити к профессиональной покраске квартир и офисов в Ярославле. Команда мастеров, гармония цвета, гарантия 24 месяца.",
    path: "/o-nas",
  },
  {
    file: "app/garantiya/page.tsx",
    title: "Гарантия на отделочные работы — 24 месяца",
    description:
      "Гарантия 24 месяца на покраску и отделку в Ярославле: что покрывается, что нет, как заявить о дефекте.",
    path: "/garantiya",
  },
  {
    file: "app/etapy/page.tsx",
    title: "Как мы работаем — этапы от заявки до сдачи",
    description:
      "Этапы покраски и отделки в Ярославле: замер, смета, подготовка, работы, приёмка и гарантия. Что требуется от заказчика.",
    path: "/etapy",
  },
  {
    file: "app/faq/page.tsx",
    title: "Вопросы и ответы о покраске и отделке",
    description:
      "FAQ: сроки покраски, расчёт стоимости, гарантия, работа в жилой квартире, материалы — ответы для заказчиков в Ярославле.",
    path: "/faq",
  },
  {
    file: "app/statyi/page.tsx",
    title: "Статьи о покраске и отделке",
    description:
      "Практические материалы artwurt.: выбор краски, подготовка стен, акцентные стены — с примерами работ в Ярославле.",
    path: "/statyi",
  },
  {
    file: "app/politika-konfidencialnosti/page.tsx",
    title: "Политика конфиденциальности",
    description:
      "Политика обработки персональных данных сайта artwurt.: цели, состав данных, права субъекта и контакты оператора.",
    path: "/politika-konfidencialnosti",
  },
  {
    file: "app/publichnaya-oferta/page.tsx",
    title: "Публичная оферта и условия заказа",
    description:
      "Условия заказа услуг artwurt.: цены на сайте не являются публичной офертой, договор заключается после замера и согласования сметы.",
    path: "/publichnaya-oferta",
  },
]

function ensureImport(src) {
  if (src.includes('from "@/lib/seo"')) return src
  if (src.includes('from "@/lib/site"')) {
    return src.replace(
      'from "@/lib/site"',
      'from "@/lib/site"\nimport { pageMetadata } from "@/lib/seo"'
    )
  }
  return src.replace(
    'import type { Metadata } from "next"',
    'import type { Metadata } from "next"\nimport { pageMetadata } from "@/lib/seo"'
  )
}

for (const page of pages) {
  const full = path.join(root, page.file)
  let src = fs.readFileSync(full, "utf8")
  src = ensureImport(src)
  const next = `export const metadata: Metadata = pageMetadata({
  title: ${JSON.stringify(page.title)},
  description: ${JSON.stringify(page.description)},
  path: ${JSON.stringify(page.path)},
})`
  const replaced = src.replace(/export const metadata: Metadata = \{[\s\S]*?\n\}/, next)
  if (replaced === src) {
    console.error("no match", page.file)
    process.exitCode = 1
    continue
  }
  fs.writeFileSync(full, replaced)
  console.log("patched", page.file)
}

// service pages with keywords
const services = [
  {
    file: "app/uslugi/pokraska/page.tsx",
    title: "Покраска стен и помещений в Ярославле — цена за м²",
    description:
      "Покраска стен, потолков и помещений в Ярославле от 400 ₽/м². Ровные границы, 1–3 слоя, защита мебели. Мастера с опытом 20 лет, гарантия 24 месяца.",
    path: "/uslugi/pokraska",
    keywordsExpr: `[...service.keywords, "малярные работы Ярославль", "покраска квартир Ярославль"]`,
  },
  {
    file: "app/uslugi/otdelka/page.tsx",
    title: "Техническая отделка и шпаклёвка стен в Ярославле",
    description:
      "Домашняя техническая отделка в Ярославле: стартовая и финишная шпаклёвка, выравнивание, шлифовка, грунтовка. Подготовка под покраску и обои от 350 ₽/м².",
    path: "/uslugi/otdelka",
    keywordsExpr: `[...service.keywords, "финишная отделка Ярославль"]`,
  },
  {
    file: "app/uslugi/hudozhestvennaya/page.tsx",
    title: "Художественная покраска стен в Ярославле",
    description:
      "Художественная и декоративная покраска в Ярославле: шёлк, бархат, лессировка, акцентные стены. Выкрас на объекте, от 900 ₽/м², гарантия 24 месяца.",
    path: "/uslugi/hudozhestvennaya",
    keywordsExpr: `[...service.keywords, "декоративная покраска Ярославль"]`,
  },
]

for (const page of services) {
  const full = path.join(root, page.file)
  let src = fs.readFileSync(full, "utf8")
  src = ensureImport(src)
  const next = `export const metadata: Metadata = pageMetadata({
  title: ${JSON.stringify(page.title)},
  description: ${JSON.stringify(page.description)},
  path: ${JSON.stringify(page.path)},
  keywords: ${page.keywordsExpr},
})`
  const replaced = src.replace(/export const metadata: Metadata = \{[\s\S]*?\n\}/, next)
  if (replaced === src) {
    console.error("no match", page.file)
    process.exitCode = 1
    continue
  }
  fs.writeFileSync(full, replaced)
  console.log("patched", page.file)
}

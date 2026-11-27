import { site } from "./site"

export type TocItem = { id: string; label: string }

export type SeoOffer = {
  name: string
  priceFrom: number
  unit: string
  description: string
}

export type SeoLanding = {
  slug: string
  kind: "service" | "district"
  h1: string
  title: string
  description: string
  keywords: string[]
  intro: string
  serviceType: "Покраска стен" | "Отделка помещений" | "Художественная покраска" | "Малярные работы"
  serviceSlug: "pokraska" | "otdelka" | "hudozhestvennaya" | "malyarnye"
  areaName: string
  areaType: "City" | "AdministrativeArea"
  toc: TocItem[]
  offers: SeoOffer[]
  sections: { id: string; title: string; body: string[] }[]
  faqs: { q: string; a: string }[]
  related: { href: string; label: string }[]
}

export const districts = [
  {
    slug: "dzerzhinskiy",
    name: "Дзержинский район",
    short: "Дзержинский",
    note: "Брагино, крупные новостройки и вторичка — частый запрос на покраску и шпаклёвку под ключ.",
  },
  {
    slug: "kirovskiy",
    name: "Кировский район",
    short: "Кировский",
    note: "Центр и историческая застройка: аккуратная работа в жилых квартирах, защита полов и мебели.",
  },
  {
    slug: "leninskiy",
    name: "Ленинский район",
    short: "Ленинский",
    note: "Пятёрка, Нефтестрой и прилегающие кварталы — отделка комнат, коридоров и кухонь.",
  },
  {
    slug: "zavolzhskiy",
    name: "Заволжский район",
    short: "Заволжский",
    note: "Заволжье: выезд на замер, покраска стен и потолков в квартирах и частных домах.",
  },
  {
    slug: "frunzenskiy",
    name: "Фрунзенский район",
    short: "Фрунзенский",
    note: "Юг города — малярные работы, подготовка под покраску и декоративные акценты.",
  },
  {
    slug: "krasnoperekopskiy",
    name: "Красноперекопский район",
    short: "Красноперекопский",
    note: "Перекоп и прилегающие улицы — финишная отделка и покраска помещений под сдачу и для жизни.",
  },
] as const

const paintingOffers: SeoOffer[] = [
  {
    name: "Покраска стен в 2 слоя",
    priceFrom: 400,
    unit: "м²",
    description: "Матовая интерьерная покраска стен валиком и кистью",
  },
  {
    name: "Покраска потолков в 2 слоя",
    priceFrom: 450,
    unit: "м²",
    description: "Покраска потолка с подготовкой примыканий",
  },
  {
    name: "Финишная шпаклёвка под покраску",
    priceFrom: 550,
    unit: "м²",
    description: "Выравнивание и шлифовка под матовую краску",
  },
  {
    name: "Грунтовка стен и потолков",
    priceFrom: 90,
    unit: "м²",
    description: "Грунт для равномерного впитывания и меньшего расхода краски",
  },
]

const finishingOffers: SeoOffer[] = [
  {
    name: "Стартовая шпаклёвка стен",
    priceFrom: 350,
    unit: "м²",
    description: "Выравнивание плоскости, заделка дефектов",
  },
  {
    name: "Финишная шпаклёвка под обои",
    priceFrom: 450,
    unit: "м²",
    description: "Подготовка под плотные и флизелиновые обои",
  },
  {
    name: "Финишная шпаклёвка под покраску",
    priceFrom: 550,
    unit: "м²",
    description: "Гладкая поверхность под краску",
  },
  {
    name: "Стеклохолст («паутинка»)",
    priceFrom: 250,
    unit: "м²",
    description: "Армирование против трещин в новостройке",
  },
]

function districtLanding(
  d: (typeof districts)[number],
  focus: "pokraska" | "otdelka"
): SeoLanding {
  const isPaint = focus === "pokraska"
  const slug = isPaint
    ? `pokraska-sten-${d.slug}-yaroslavl`
    : `otdelka-${d.slug}-yaroslavl`
  const serviceType = isPaint ? "Покраска стен" : "Отделка помещений"
  const h1 = isPaint
    ? `Покраска стен в ${d.short} районе Ярославля`
    : `Отделка квартир в ${d.short} районе Ярославля`

  return {
    slug,
    kind: "district",
    h1,
    title: `${h1} — цены от ${isPaint ? 400 : 350} ₽/м² | ${site.name}`,
    description: isPaint
      ? `${h1}: малярные работы, подготовка, смета до старта. Выезд на замер бесплатно. Гарантия ${site.guaranteeMonths} месяца.`
      : `${h1}: шпаклёвка, выравнивание, подготовка под покраску. Фиксированная смета, гарантия ${site.guaranteeMonths} месяца.`,
    keywords: [
      isPaint
        ? `покраска стен ${d.short} Ярославль`
        : `отделка ${d.short} Ярославль`,
      isPaint
        ? `малярные работы ${d.name}`
        : `шпаклёвка стен ${d.name}`,
      `ремонт стен ${d.short}`,
    ],
    intro: `${d.note} ${site.name} делает ${isPaint ? "покраску стен и потолков" : "техническую отделку стен"} в ${d.name} Ярославля: постоянная бригада, смета до начала, гарантия ${site.guaranteeMonths} месяца.`,
    serviceType,
    serviceSlug: isPaint ? "pokraska" : "otdelka",
    areaName: `${d.name}, Ярославль`,
    areaType: "AdministrativeArea",
    toc: [
      { id: "usluga", label: "Что входит в услугу" },
      { id: "ceny", label: "Цены" },
      { id: "kak-rabotaem", label: "Как работаем в районе" },
      { id: "pochemu-my", label: "Почему выбирают нас" },
      { id: "faq", label: "Вопросы и ответы" },
      { id: "zayavka", label: "Заявка на замер" },
    ],
    offers: isPaint ? paintingOffers : finishingOffers,
    sections: [
      {
        id: "usluga",
        title: isPaint
          ? `Покраска стен — ${d.name}`
          : `Отделка помещений — ${d.name}`,
        body: [
          isPaint
            ? `Выполняем покраску стен в ${d.short} районе Ярославля: подготовка основания, грунт, покраска в 1–3 слоя, ровные границы у потолка и плинтусов.`
            : `Делаем техническую отделку в ${d.short} районе: стартовая и финишная шпаклёвка, шлифовка, грунт, армирование стыков при усадке.`,
          "Работаем в жилых квартирах: укрываем полы и мебель, убираем зону каждый день, не курим на объекте.",
        ],
      },
      {
        id: "kak-rabotaem",
        title: `Как проходит заказ в ${d.short} районе`,
        body: [
          "1) Заявка и бесплатный выезд на замер по адресу в районе.",
          "2) Фиксируем смету: объём в м², состав работ, сроки.",
          "3) Готовим поверхность и выполняем покраску или отделку по договору.",
          "4) Сдаём при боковом свете и даём гарантию на работы.",
        ],
      },
      {
        id: "pochemu-my",
        title: "Почему выбирают нас",
        body: [
          `${site.name} — локальный подрядчик в Ярославле: услуга «${serviceType}», район «${d.name}», цена от ${isPaint ? 400 : 350} ₽/м², телефон ${site.phone}.`,
          "Смета без сюрпризов, оплата по этапам, материалы low-VOC по запросу.",
        ],
      },
    ],
    faqs: [
      {
        q: `Сколько стоит ${isPaint ? "покраска стен" : "отделка"} в ${d.short} районе?`,
        a: `Ориентир — от ${isPaint ? 400 : 350} ₽/м² за работу без материалов. Точную сумму фиксируем после бесплатного замера в ${d.name}.`,
      },
      {
        q: "Выезжаете ли вы на замер в этот район?",
        a: `Да, выезжаем по ${d.name} Ярославля. Замер и смета бесплатные.`,
      },
      {
        q: "Какая гарантия?",
        a: `Гарантия ${site.guaranteeMonths} месяца на выполненные нами работы — прописываем в договоре.`,
      },
    ],
    related: [
      {
        href: isPaint ? "/pokraska-sten-v-yaroslavle" : "/otdelka-v-yaroslavle",
        label: isPaint ? "Покраска стен в Ярославле" : "Отделка в Ярославле",
      },
      { href: "/ceny", label: "Прайс на работы" },
      { href: "/kontakty", label: "Заказать замер" },
    ],
  }
}

export const seoLandings: SeoLanding[] = [
  {
    slug: "pokraska-sten-v-yaroslavle",
    kind: "service",
    h1: "Покраска стен в Ярославле",
    title: `Покраска стен в Ярославле — цена от 400 ₽/м² | ${site.name}`,
    description:
      "Покраска стен и потолков в Ярославле от 400 ₽/м². Подготовка, грунт, 1–3 слоя, фиксированная смета, гарантия 24 месяца. Бесплатный замер.",
    keywords: [
      "покраска стен Ярославль",
      "покраска стен в Ярославле",
      "покраска квартир Ярославль",
      "малярные работы Ярославль цена",
    ],
    intro:
      "Профессиональная покраска стен в Ярославле и области: ровный цвет, чистые границы, защита мебели. Мастера с опытом 20 лет — смета до старта, гарантия 24 месяца.",
    serviceType: "Покраска стен",
    serviceSlug: "pokraska",
    areaName: "Ярославль",
    areaType: "City",
    toc: [
      { id: "usluga", label: "Услуга и состав работ" },
      { id: "ceny", label: "Цены на покраску" },
      { id: "rayony", label: "Районы Ярославля" },
      { id: "etapy", label: "Этапы" },
      { id: "materialy", label: "Материалы и экология" },
      { id: "faq", label: "FAQ" },
      { id: "zayavka", label: "Заявка" },
    ],
    offers: paintingOffers,
    sections: [
      {
        id: "usluga",
        title: "Что входит в покраску стен",
        body: [
          "Укрытие полов, окон, дверей и мебели плёнкой и малярным скотчем.",
          "Проверка основания, локальная подшпаклёвка и шлифовка дефектов.",
          "Грунтование, покраска в 1–3 слоя, прокраска углов кистью, проверка при дневном свете.",
        ],
      },
      {
        id: "etapy",
        title: "Этапы покраски",
        body: [
          "Замер → смета → подготовка → покраска со сушкой слоёв → приёмка и гарантия.",
          "Сроки комнаты обычно 1–3 дня на покраску плюс подготовка при необходимости.",
        ],
      },
      {
        id: "materialy",
        title: "Материалы",
        body: [
          "Работаем с интерьерными красками на водной основе, по запросу — low-VOC составы с низким запахом.",
          "Можете купить краску сами по нашему списку или поручить закупку нам по чеку.",
        ],
      },
    ],
    faqs: [
      {
        q: "Сколько стоит покраска стен в Ярославле?",
        a: "От 400 ₽/м² за покраску стен в 2 слоя (работа без материалов). Итог зависит от подготовки и числа слоёв — фиксируем после замера.",
      },
      {
        q: "Можно ли красить в жилой квартире?",
        a: "Да. Укрываем мебель и полы, убираем каждый день, используем составы с умеренным запахом.",
      },
      {
        q: "Даёте ли гарантию?",
        a: "Да, 24 месяца на качество наших работ — в договоре.",
      },
    ],
    related: [
      { href: "/otdelka-v-yaroslavle", label: "Отделка в Ярославле" },
      { href: "/malyarnye-raboty-yaroslavl", label: "Малярные работы" },
      { href: "/uslugi/pokraska", label: "Подробнее об услуге" },
      { href: "/ceny", label: "Полный прайс" },
    ],
  },
  {
    slug: "otdelka-v-yaroslavle",
    kind: "service",
    h1: "Отделка в Ярославле",
    title: `Отделка квартир в Ярославле — шпаклёвка и подготовка от 350 ₽/м² | ${site.name}`,
    description:
      "Отделка стен в Ярославле: шпаклёвка, выравнивание, подготовка под покраску и обои. Цены от 350 ₽/м², бесплатный замер, гарантия 24 месяца.",
    keywords: [
      "отделка Ярославль",
      "отделка квартир Ярославль",
      "шпаклёвка стен Ярославль",
      "финишная отделка Ярославль",
    ],
    intro:
      "Техническая и финишная отделка в Ярославле: готовим стены так, чтобы краска и обои легли ровно. Фиксированная смета, чистота на объекте, гарантия 24 месяца.",
    serviceType: "Отделка помещений",
    serviceSlug: "otdelka",
    areaName: "Ярославль",
    areaType: "City",
    toc: [
      { id: "usluga", label: "Виды отделки" },
      { id: "ceny", label: "Цены" },
      { id: "rayony", label: "Районы" },
      { id: "novostroyka", label: "Новостройка и вторичка" },
      { id: "faq", label: "FAQ" },
      { id: "zayavka", label: "Заявка" },
    ],
    offers: finishingOffers,
    sections: [
      {
        id: "usluga",
        title: "Какую отделку делаем",
        body: [
          "Стартовая и финишная шпаклёвка, шлифовка, грунтовка, заделка трещин, стеклохолст.",
          "Под покраску — более высокий класс гладкости; под плотные обои требования мягче, но геометрия углов важна.",
        ],
      },
      {
        id: "novostroyka",
        title: "Новостройка и вторичка",
        body: [
          "В новостройке учитываем усадку и предлагаем армирование стыков.",
          "Во вторичке сначала снимаем старые покрытия и восстанавливаем основание — без этого новая отделка не держится.",
        ],
      },
    ],
    faqs: [
      {
        q: "Сколько стоит отделка стен в Ярославле?",
        a: "Стартовая шпаклёвка — от 350 ₽/м², финиш под покраску — от 550 ₽/м². Точная смета после осмотра.",
      },
      {
        q: "Нужна ли отделка, если уже есть штукатурка?",
        a: "Часто да: под краску почти всегда нужна финишная шпаклёвка и шлифовка. На замере скажем честно, что уже готово.",
      },
      {
        q: "Сколько времени занимает отделка комнаты?",
        a: "Обычно 3–5 дней на шпаклёвку с учётом сушки — зависит от площади и исходного состояния.",
      },
    ],
    related: [
      { href: "/pokraska-sten-v-yaroslavle", label: "Покраска стен" },
      { href: "/uslugi/otdelka", label: "Услуга: техническая отделка" },
      { href: "/ceny", label: "Цены" },
    ],
  },
  {
    slug: "malyarnye-raboty-yaroslavl",
    kind: "service",
    h1: "Малярные работы в Ярославле",
    title: `Малярные работы в Ярославле — покраска и подготовка | ${site.name}`,
    description:
      "Малярные работы в Ярославле: покраска стен и потолков, подготовка, грунтовка. Цены, гарантия 24 месяца, выезд по районам города.",
    keywords: [
      "малярные работы Ярославль",
      "маляр Ярославль",
      "малярные работы цена Ярославль",
    ],
    intro:
      "Малярные работы под ключ в Ярославле: от подготовки стен до финишной покраски. Без субподряда, со сметой до начала работ.",
    serviceType: "Малярные работы",
    serviceSlug: "malyarnye",
    areaName: "Ярославль",
    areaType: "City",
    toc: [
      { id: "usluga", label: "Состав малярных работ" },
      { id: "ceny", label: "Цены" },
      { id: "rayony", label: "Районы" },
      { id: "faq", label: "FAQ" },
      { id: "zayavka", label: "Заявка" },
    ],
    offers: paintingOffers,
    sections: [
      {
        id: "usluga",
        title: "Какие малярные работы выполняем",
        body: [
          "Покраска стен, потолков, откосов; подготовка и грунтовка; декоративные акценты по запросу.",
          "Работаем в квартирах, офисах, небольших коммерческих помещениях Ярославля.",
        ],
      },
    ],
    faqs: [
      {
        q: "Чем отличаются малярные работы от простой покраски?",
        a: "Малярные работы включают подготовку основания, грунт, защиту примыканий и контроль слоёв — не только «пройтись валиком».",
      },
      {
        q: "Какая цена малярных работ в Ярославле?",
        a: "Покраска стен от 400 ₽/м², потолков от 450 ₽/м². Подготовка считается отдельно по состоянию стен.",
      },
    ],
    related: [
      { href: "/pokraska-sten-v-yaroslavle", label: "Покраска стен в Ярославле" },
      { href: "/otdelka-v-yaroslavle", label: "Отделка" },
    ],
  },
  {
    slug: "hudozhestvennaya-pokraska-yaroslavl",
    kind: "service",
    h1: "Художественная покраска в Ярославле",
    title: `Художественная покраска стен в Ярославле — от 900 ₽/м² | ${site.name}`,
    description:
      "Художественная и декоративная покраска в Ярославле: шёлк, геометрия, комикс-роспись. Выкрас на объекте, от 900 ₽/м², гарантия 24 месяца.",
    keywords: [
      "художественная покраска Ярославль",
      "декоративная покраска Ярославль",
      "роспись стен Ярославль",
    ],
    intro:
      "Художественная покраска стен в Ярославле: декоративные эффекты и роспись акцентных стен на водных составах. Сначала выкрас — потом работа.",
    serviceType: "Художественная покраска",
    serviceSlug: "hudozhestvennaya",
    areaName: "Ярославль",
    areaType: "City",
    toc: [
      { id: "usluga", label: "Эффекты и роспись" },
      { id: "ceny", label: "Цены" },
      { id: "rayony", label: "Районы" },
      { id: "faq", label: "FAQ" },
      { id: "zayavka", label: "Заявка" },
    ],
    offers: [
      {
        name: "Декоративная / художественная покраска",
        priceFrom: 900,
        unit: "м²",
        description: "Эффекты шёлка, геометрия, акцентные техники",
      },
      {
        name: "Комикс-роспись / панно",
        priceFrom: 1200,
        unit: "м²",
        description: "Художественная роспись акцентной стены",
      },
      ...paintingOffers.slice(0, 2),
    ],
    sections: [
      {
        id: "usluga",
        title: "Что делаем",
        body: [
          "Шёлк, бархат, лессировка, геометрические полосы, комикс-роспись для детских.",
          "Обязательный выкрас на вашей стене: декоративные составы сильно зависят от света.",
        ],
      },
    ],
    faqs: [
      {
        q: "Сколько стоит художественная покраска в Ярославле?",
        a: "От 900 ₽/м² без подготовки и материалов. Роспись и сложные панно — индивидуально после эскиза.",
      },
      {
        q: "Безопасны ли составы для детской?",
        a: "Используем акриловые составы на водной основе. Подберём вариант с низким запахом.",
      },
    ],
    related: [
      { href: "/uslugi/hudozhestvennaya", label: "Услуга и решения" },
      { href: "/pokraska-sten-v-yaroslavle", label: "Обычная покраска стен" },
    ],
  },
  ...districts.flatMap((d) => [
    districtLanding(d, "pokraska"),
    districtLanding(d, "otdelka"),
  ]),
]

export function getSeoLanding(slug: string) {
  return seoLandings.find((p) => p.slug === slug)
}

export function getAllSeoSlugs() {
  return seoLandings.map((p) => p.slug)
}

export function buildServiceJsonLd(page: SeoLanding) {
  const pageUrl = `${site.url}/${page.slug}`
  const offers = page.offers.map((o) => ({
    "@type": "Offer",
    name: o.name,
    description: o.description,
    price: o.priceFrom,
    priceCurrency: "RUB",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: o.priceFrom,
      priceCurrency: "RUB",
      unitText: o.unit,
      referenceQuantity: {
        "@type": "QuantitativeValue",
        value: 1,
        unitCode: o.unit === "м²" ? "MTK" : "MTR",
      },
    },
    availability: "https://schema.org/InStock",
    url: pageUrl,
    areaServed: {
      "@type": page.areaType,
      name: page.areaName,
    },
  }))

  const minPrice = Math.min(...page.offers.map((o) => o.priceFrom))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.h1,
        description: page.description,
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${pageUrl}#service` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#usluga", "#ceny"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Главная",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.h1,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: page.serviceType,
        alternateName: page.h1,
        description: page.intro,
        serviceType: page.serviceType,
        provider: { "@id": `${site.url}/#business` },
        areaServed: {
          "@type": page.areaType,
          name: page.areaName,
          containedInPlace:
            page.areaType === "AdministrativeArea"
              ? { "@type": "City", name: "Ярославль" }
              : { "@type": "AdministrativeArea", name: "Ярославская область" },
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "RUB",
          lowPrice: minPrice,
          offerCount: page.offers.length,
          offers,
        },
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${site.url}/#business`,
        name: site.name,
        url: site.url,
        telephone: site.phoneHref.replace("tel:", ""),
        email: site.email,
        image: `${site.url}/portfolio/01-kvartira-novostroyka-v2.jpg`,
        priceRange: "₽₽",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ярославль",
          addressRegion: "Ярославская область",
          addressCountry: "RU",
        },
        areaServed: districts.map((d) => ({
          "@type": "AdministrativeArea",
          name: d.name,
        })),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "20:00",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#offers`,
        name: `Прайс: ${page.serviceType} — ${page.areaName}`,
        itemListElement: page.offers.map((o, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: o.name,
            description: o.description,
            offers: {
              "@type": "Offer",
              price: o.priceFrom,
              priceCurrency: "RUB",
              availability: "https://schema.org/InStock",
            },
          },
        })),
      },
    ],
  }
}

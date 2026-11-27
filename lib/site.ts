export const site = {
  name: "artwurt.",
  legalName: "ИП Кузнецов Алексей Сергеевич",
  tagline: "Покраска помещений и финишная отделка в Ярославле",
  description:
    "artwurt. — покраска стен и потолков, техническая отделка и художественная покраска в Ярославле. Мастера с опытом 20 лет, фиксированная смета после бесплатного замера, гарантия 24 месяца.",
  /** Короткое описание проекта для шаринга и сниппетов */
  projectBlurb:
    "Локальная мастерская финишной отделки: покраска, шпаклёвка и художественные эффекты для квартир и коммерции в Ярославле и области.",
  url: "https://artwurt.ru",
  locale: "ru_RU",
  phone: "+7 910 973-93-04",
  phoneHref: "tel:+79109739304",
  email: "book@artwurt.ru",
  city: "Ярославль",
  region: "Ярославская область",
  address: "Ярославль и область",
  experienceYears: 20,
  guaranteeMonths: 24,
  workHours: "Ежедневно 9:00–20:00",
  logo: "/logo-cat-v3.png",
  ogImage: "/opengraph-image.png",
  social: {
    telegram: "https://t.me/steny_yar",
    whatsapp: "https://wa.me/79109739304",
  },
} as const

export const nav = [
  { href: "/uslugi", label: "Услуги" },
  { href: "/ceny", label: "Цены" },
  { href: "/raboty", label: "Работы" },
  { href: "/o-nas", label: "О нас" },
  { href: "/garantiya", label: "Гарантия" },
  { href: "/kontakty", label: "Контакты" },
] as const

export const keywords = [
  "покраска помещений Ярославль",
  "покраска стен Ярославль",
  "малярные работы Ярославль",
  "отделка стен Ярославль",
  "художественная покраска Ярославль",
  "шпаклёвка стен Ярославль",
  "покраска квартир Ярославль",
  "финишная отделка Ярославль",
] as const

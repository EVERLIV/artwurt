export type SolutionVariant = {
  id: string
  title: string
  description: string
  materials: string
  image: string
  eco: string
}

export type ServiceSolutions = {
  serviceSlug: "pokraska" | "otdelka" | "hudozhestvennaya"
  eyebrow: string
  title: string
  intro: string
  variants: SolutionVariant[]
}

export const serviceSolutions: ServiceSolutions[] = [
  {
    serviceSlug: "pokraska",
    eyebrow: "Интересные решения",
    title: "Варианты покраски под ваш интерьер",
    intro:
      "Готовые направления: экологичные материалы, аккуратная работа без пыли в жилой зоне и понятный результат до старта.",
    variants: [
      {
        id: "pokraska-eco-white",
        title: "Свежий белый — low-VOC",
        description:
          "Светлая матовая покраска на водной основе с низким содержанием ЛОС. Воздух в комнате быстрее становится комфортным — подходит для спален и детских.",
        materials: "Водоэмульсионная краска low-VOC, грунт глубокого проникновения",
        eco: "Без резкого запаха, можно жить в квартире во время работ",
        image: "/portfolio/solutions/pokraska-eco-white.jpg",
      },
      {
        id: "pokraska-warm-sand",
        title: "Тёплый песок",
        description:
          "Спокойный бежево-песочный тон визуально делает комнату уютнее. Моющееся матовое покрытие — удобно для кухни-гостиной и коридоров.",
        materials: "Моющаяся интерьерная краска, матовый финиш",
        eco: "Влажная уборка без агрессивной химии",
        image: "/portfolio/solutions/pokraska-warm-sand.jpg",
      },
      {
        id: "pokraska-soft-graphite",
        title: "Мягкий графит — акцент",
        description:
          "Одна стена в мягком графите, остальные светлые. Чёткие границы по уровню, ровный цвет в 2–3 слоя без полос.",
        materials: "Пигментированная матовая краска + укрывистый грунт",
        eco: "Меньше перекрасов — меньше расход материала",
        image: "/portfolio/solutions/pokraska-soft-graphite.jpg",
      },
      {
        id: "pokraska-sage-calm",
        title: "Спокойный шалфей",
        description:
          "Приглушённый sage на больших плоскостях: комната выглядит свежее и дороже. Матовый финиш скрывает мелкие неровности.",
        materials: "Интерьерная матовая краска, колеровка на объекте / в базе",
        eco: "Водная основа, умеренный запах при проветривании",
        image: "/portfolio/solutions/pokraska-sage-calm.jpg",
      },
      {
        id: "pokraska-dusty-rose",
        title: "Пыльная роза",
        description:
          "Мягкий розово-бежевый акцент для спальни или гостиной. Остальные стены — тёплый off-white, чтобы тон не «кричал».",
        materials: "Матовая краска с хорошей укрывистостью, грунт под цвет",
        eco: "Без растворителей, безопасно для жилых комнат",
        image: "/portfolio/solutions/pokraska-dusty-rose.jpg",
      },
      {
        id: "pokraska-sky-mist",
        title: "Небесный mist",
        description:
          "Светло-голубой / серо-голубой тон для кабинета и детской. Спокойный фон под мебель и текстиль.",
        materials: "Интерьерная краска, матовый финиш",
        eco: "Low-VOC линейки по запросу",
        image: "/portfolio/02-spalnya-vtorichka-v2.jpg",
      },
    ],
  },
  {
    serviceSlug: "otdelka",
    eyebrow: "Интересные решения",
    title: "Варианты технической подготовки",
    intro:
      "От качества шпаклёвки зависит, как ляжет краска. Подбираем пакет работ под состояние стен и экологичные смеси.",
    variants: [
      {
        id: "otdelka-q4",
        title: "Гладкость под покраску Q4",
        description:
          "Финишная шпаклёвка и шлифовка под контрольным светом. Стена готова к матовой краске без теней от шпателя.",
        materials: "Гипсовые смеси, стеклохолст при необходимости, эко-грунт",
        eco: "Минимум пыли: пылесос на шлифовке, плёнка на полу",
        image: "/portfolio/solutions/otdelka-q4-smooth.jpg",
      },
      {
        id: "otdelka-cracks",
        title: "Ремонт трещин и стыков",
        description:
          "Расшивка, армирование и выравнивание — чтобы новая отделка не пошла сеткой через сезон, особенно во вторичке и новостройке.",
        materials: "Серпянка / стеклохолст, эластичная шпаклёвка",
        eco: "Переделка не нужна — экономия материалов в будущем",
        image: "/portfolio/solutions/otdelka-crack-repair.jpg",
      },
      {
        id: "otdelka-full",
        title: "Стены + потолок под ключ",
        description:
          "Полный цикл подготовки комнаты: грунт, выравнивание, финиш. Чистовая база для покраски или обоев.",
        materials: "Стартовая и финишная шпаклёвка, грунт, расходники мастера",
        eco: "Ежедневная уборка зоны работ, защита мебели",
        image: "/portfolio/solutions/otdelka-ceiling-walls.jpg",
      },
      {
        id: "otdelka-glassfiber",
        title: "Стеклохолст под покраску",
        description:
          "Армируем плоскость перед финишем: меньше риска трещин на стыках ГКЛ и в новостройке. Дальше — гладкий финиш и цвет.",
        materials: "Стеклохолст, клей, финишная шпаклёвка, грунт",
        eco: "Один цикл вместо повторных переделок",
        image: "/portfolio/solutions/otdelka-glassfiber.jpg",
      },
      {
        id: "otdelka-moisture",
        title: "Влажные зоны",
        description:
          "Подготовка стен в санузле и у кухни: влагостойкие смеси и ровная база под моющуюся краску или плитку.",
        materials: "Влагостойкая шпаклёвка / штукатурка, грунт",
        eco: "Долговечная база — меньше ремонтов во влажных зонах",
        image: "/portfolio/solutions/otdelka-moisture.jpg",
      },
      {
        id: "otdelka-local",
        title: "Локальная подшпаклёвка",
        description:
          "Если стена в целом ровная — чиним сколы, швы и царапины без полного цикла. Быстрее и дешевле полного «под ноль».",
        materials: "Финишная шпаклёвка, грунт, шлифовка точечно",
        eco: "Меньше пыли и отходов, чем при полной подготовке",
        image: "/portfolio/05-koridor-v2.jpg",
      },
    ],
  },
  {
    serviceSlug: "hudozhestvennaya",
    eyebrow: "Интересные решения",
    title: "Варианты художественной отделки",
    intro:
      "Декоративные эффекты на водной основе: выкрас на вашей стене, безопасные составы и аккуратное нанесение без стыков захваток.",
    variants: [
      {
        id: "art-comic",
        title: "Комикс-роспись",
        description:
          "Акцентная стена в стиле комикса: контуры, панели, речевые пузыри. Остальные стены — ровная матовая покраска.",
        materials: "Акриловые краски на водной основе, матовый лак по желанию",
        eco: "Без растворителей, подходит для детских",
        image: "/portfolio/solutions/art-comic-kids.jpg",
      },
      {
        id: "art-silk",
        title: "Эффект шёлка",
        description:
          "Перламутровое декоративное покрытие с мягким переливом. Делаем пробный выкрас при вашем освещении.",
        materials: "Декоративная краска «шёлк», тонированный грунт",
        eco: "Водорастворимый состав, низкий запах",
        image: "/portfolio/solutions/art-silk-accent.jpg",
      },
      {
        id: "art-stripes",
        title: "Геометрия и полосы",
        description:
          "Чёткие маскированные полосы или геометрический акцент — как в современных офисах и гостиных. Ровные линии, два тона.",
        materials: "Интерьерные краски + малярный скотч профессионального класса",
        eco: "Точный расход краски, без лишних слоёв",
        image: "/portfolio/solutions/art-geometry-stripes.jpg",
      },
      {
        id: "art-limewash",
        title: "Известковая размывка",
        description:
          "Мягкая «облачная» фактура в духе limewash: тёплые бежевые и кремовые переливы. Стена живая, но не пёстрая.",
        materials: "Минеральные / декоративные составы на водной основе",
        eco: "Дышащее покрытие, без резкого запаха",
        image: "/portfolio/solutions/art-limewash.jpg",
      },
      {
        id: "art-microcement",
        title: "Микроцемент-эффект",
        description:
          "Бесшовный матовый «бетон» на стене: спокойный графит или тёплый серый. Акцент без грубой фактуры стройки.",
        materials: "Декоративное покрытие под бетон / микроцементный эффект",
        eco: "Готовый вид без пыльной стяжки на объекте",
        image: "/portfolio/solutions/art-microcement.jpg",
      },
      {
        id: "art-ombre",
        title: "Градиент ombré",
        description:
          "Плавный переход тона от пола к потолку или между двумя стенами. Согласуем выкрас и границы до старта.",
        materials: "Интерьерные краски, ручная растушёвка",
        eco: "Только водные составы, без растворителей",
        image: "/portfolio/01-kvartira-novostroyka-v2.jpg",
      },
    ],
  },
]

export function getSolutionsForService(slug: string) {
  return serviceSolutions.find((s) => s.serviceSlug === slug)
}

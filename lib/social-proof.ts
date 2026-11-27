export type Review = {
  id: string
  name: string
  date: string
  source: "Яндекс" | "2ГИС" | "Авито" | "WhatsApp"
  rating: number
  text: string
  tags: string[]
  avatar: string
}

export { articlesList as articles } from "./articles"

export const reviewStats = {
  rating: 4.9,
  count: 86,
}

export const reviewSources = [
  { id: "all", label: "Все", rating: "4.9" },
  { id: "yandex", label: "Яндекс", rating: "4.9" },
  { id: "2gis", label: "2ГИС", rating: "5.0" },
  { id: "avito", label: "Авито", rating: "4.8" },
] as const

export const reviewTopics = [
  "Качество",
  "Сроки",
  "Цена",
  "Чистота",
  "Мастера",
  "Смета",
] as const

export const reviews: Review[] = [
  {
    id: "1",
    name: "Марина К.",
    date: "12.10.2025",
    source: "Яндекс",
    rating: 5,
    text: "Красили гостиную и коридор. Стены ровные, цвет лёг без полос. Мастера аккуратные, мебель закрыли, мусор вынесли. Смета совпала с договором.",
    tags: ["Качество", "Чистота", "Смета"],
    avatar: "/reviews/r1.jpg",
  },
  {
    id: "2",
    name: "Игорь С.",
    date: "03.09.2025",
    source: "2ГИС",
    rating: 5,
    text: "Делали техническую отделку перед покраской в новостройке. По срокам уложились, шпаклёвка под контрольным светом — претензий нет.",
    tags: ["Сроки", "Качество", "Мастера"],
    avatar: "/reviews/r2.jpg",
  },
  {
    id: "3",
    name: "Елена В.",
    date: "21.08.2025",
    source: "Яндекс",
    rating: 5,
    text: "Художественная стена в детской — кот и графика. Согласовали эскиз, сделали аккуратно. Ребёнку нравится, нам тоже.",
    tags: ["Качество", "Мастера"],
    avatar: "/reviews/r3.jpg",
  },
  {
    id: "4",
    name: "Андрей П.",
    date: "14.07.2025",
    source: "Авито",
    rating: 4,
    text: "Офис на Фрунзе: покрасили open space. Цена адекватная для Ярославля, работы без сюрпризов. Единственное — ждали краску день.",
    tags: ["Цена", "Сроки"],
    avatar: "/reviews/r4.jpg",
  },
  {
    id: "5",
    name: "Ольга М.",
    date: "02.06.2025",
    source: "WhatsApp",
    rating: 5,
    text: "Брал замер через сайт. Приехали вовремя, смета понятная. Покраска спальни и кухни — всё ровно, запах краски выветрился быстро.",
    tags: ["Смета", "Качество"],
    avatar: "/reviews/r5.jpg",
  },
  {
    id: "6",
    name: "Денис Р.",
    date: "18.05.2025",
    source: "2ГИС",
    rating: 5,
    text: "Постоянная бригада, без субподряда — видно по результату. Рекомендую, если нужна покраска без головной боли.",
    tags: ["Мастера", "Качество"],
    avatar: "/reviews/r6.jpg",
  },
]

import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { SectionHeading } from "@/components/site/section-heading"
import { SolutionsSection } from "@/components/site/solutions-section"
import { services } from "@/lib/content"
import { getSolutionsForService } from "@/lib/solutions"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

const service = services[2]

export const metadata: Metadata = pageMetadata({
  title: "Художественная покраска стен в Ярославле",
  description: "Художественная и декоративная покраска в Ярославле: шёлк, бархат, лессировка, акцентные стены. Выкрас на объекте, от 900 ₽/м², гарантия 24 месяца.",
  path: "/uslugi/hudozhestvennaya",
  keywords: [...service.keywords, "декоративная покраска Ярославль"],
})

const effects = [
  { name: "Шёлк", look: "Мягкий перелив, меняется от угла взгляда" },
  { name: "Бархат / велюр", look: "Глубокий матовый цвет с лёгкой «ворсистостью»" },
  { name: "Песок", look: "Мелкое мерцающее зерно" },
  { name: "Лессировка", look: "Полупрозрачный слой, эффект старины" },
  { name: "Фактурный валик", look: "Повторяющийся рельефный узор" },
]

export default function ArtisticPage() {
  return (
    <>
      <PageHero
        eyebrow="Художественная покраска"
        title="Декоративные эффекты на стенах в Ярославле"
        description="Тонкослойные составы с перламутром и фактурой. Делаем выкрас на вашей стене — утверждаете оттенок, затем работаем."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <FadeIn>
          <SectionHeading
            title="Популярные эффекты"
            description="Декоративная покраска тоньше штукатурки: быстрее на больших площадях и часто выгоднее для акцентной стены."
          />
        </FadeIn>
        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="px-5 py-3 font-medium">Эффект</th>
                <th className="px-5 py-3 font-medium">Как выглядит</th>
              </tr>
            </thead>
            <tbody>
              {effects.map((row) => (
                <tr key={row.name} className="border-t border-border">
                  <td className="px-5 py-3 font-medium">{row.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{row.look}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <h2 className="font-heading text-2xl font-semibold">Как работаем</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {service.includes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border px-4 py-3 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="font-heading text-2xl font-semibold">Важно знать</h2>
            <div className="mt-6 flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                Декоративные краски сильно зависят от света. Тот же «шёлк» в
                каталоге и на северной стене спальни — два разных цвета. Поэтому
                выкрас на объекте обязателен.
              </p>
              <p>
                Одну стену делает один мастер от угла до угла — иначе на стыке
                захваток останется граница: у разных рук разный рисунок.
              </p>
              <p>
                Цена — от {service.priceFrom} ₽/м² без подготовки и материалов.
                Часто эффект ставят на одну акцентную стену, остальные красят в
                спокойный тон.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <SolutionsSection data={getSolutionsForService("hudozhestvennaya")!} />

      <CtaBand
        title="Подберём эффект под ваш интерьер"
        source="hudozhestvennaya"
      />
    </>
  )
}

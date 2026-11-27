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

const service = services[1]

export const metadata: Metadata = pageMetadata({
  title: "Техническая отделка и шпаклёвка стен в Ярославле",
  description: "Домашняя техническая отделка в Ярославле: стартовая и финишная шпаклёвка, выравнивание, шлифовка, грунтовка. Подготовка под покраску и обои от 350 ₽/м².",
  path: "/uslugi/otdelka",
  keywords: [...service.keywords, "финишная отделка Ярославль"],
})

export default function FinishingPage() {
  return (
    <>
      <PageHero
        eyebrow="Техническая отделка"
        title="Шпаклёвка и подготовка стен в Ярославле"
        description="Выравниваем поверхности под покраску или обои: убираем перепады, трещины и следы старой отделки. Работаем в один или несколько слоёв."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              title="Домашняя техническая отделка под ключ"
              description="Стартовая и финишная шпаклёвка, шлифовка, грунтовка, армирование — всё, чтобы краска легла ровно и держалась годами."
            />
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Если стены не выведены под покраску, сначала нужна шпаклёвка с
              финишной шлифовкой. Это отдельная строка в смете: на замере мы
              честно говорим, достаточно ли подготовки или её придётся делать
              заново.
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <ul className="flex flex-col gap-3">
              {service.includes.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-primary pl-4 py-2 text-sm leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Под обои",
                text: "Достаточно ровной плоскости без грубых дефектов. Финиш мягче, чем под краску.",
              },
              {
                title: "Под покраску",
                text: "Максимально гладкая поверхность, шлифовка под контрольным светом, часто стеклохолст.",
              },
              {
                title: "Новостройка",
                text: "Учитываем усадку: предлагаем армирование стыков, чтобы снизить риск трещин.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-border bg-muted/25 p-5"
              >
                <h3 className="font-heading text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      <SolutionsSection data={getSolutionsForService("otdelka")!} />

      <CtaBand title="Оценим состояние стен бесплатно" source="otdelka" />
    </>
  )
}

import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { SectionHeading } from "@/components/site/section-heading"
import { PortfolioGrid } from "@/components/site/portfolio-grid"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Примеры работ — покраска и отделка в Ярославле",
  description: "Портфолио: покраска квартир, офисов, баров и магазинов в Ярославле. Художественная отделка и финишная подготовка стен.",
  path: "/raboty",
})

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Работы"
        title="Наши работы в Ярославле"
        description="Квартиры, офисы, бары и магазины: покраска, техническая и художественная отделка."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <PortfolioGrid />

        <FadeIn>
          <div className="mt-16 max-w-3xl">
            <SectionHeading
              title="Что смотреть на фото готовой отделки"
              description="Камера сглаживает дефекты. В портфолио любого мастера смотрите не на «красиво», а на конкретные детали."
            />
            <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
              {[
                "Углы и примыкания к потолку — там видна аккуратность",
                "Стыки и границы цвета при боковом свете",
                "Обрамление розеток, выключателей и радиаторов",
                "Снимки при направленном свете, а не только при мягком дневном",
              ].map((item) => (
                <li key={item} className="border-l-2 border-primary/35 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      <CtaBand title="Покажем похожие объекты на замере" source="raboty" />
    </>
  )
}

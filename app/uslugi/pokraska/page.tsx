import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { SectionHeading } from "@/components/site/section-heading"
import { Button } from "@/components/ui/button"
import { SolutionsSection } from "@/components/site/solutions-section"
import { services } from "@/lib/content"
import { getSolutionsForService } from "@/lib/solutions"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

const service = services[0]

export const metadata: Metadata = pageMetadata({
  title: "Покраска стен и помещений в Ярославле — цена за м²",
  description: "Покраска стен, потолков и помещений в Ярославле от 400 ₽/м². Ровные границы, 1–3 слоя, защита мебели. Мастера с опытом 20 лет, гарантия 24 месяца.",
  path: "/uslugi/pokraska",
  keywords: [...service.keywords, "малярные работы Ярославль", "покраска квартир Ярославль"],
})

const priceRows = [
  { name: "Покраска стен в 2 слоя", price: "от 400 ₽", unit: "м²" },
  { name: "Покраска потолков в 2 слоя", price: "от 450 ₽", unit: "м²" },
  { name: "Дополнительный слой", price: "от 200 ₽", unit: "м²" },
  { name: "Покраска откосов", price: "от 300 ₽", unit: "п.м." },
  { name: "Финишная шпаклёвка под покраску", price: "от 550 ₽", unit: "м²" },
]

export default function PaintingPage() {
  return (
    <>
      <PageHero
        eyebrow="Покраска помещений"
        title="Покраска стен и потолков в Ярославле"
        description="Красим стены, потолки и обои под покраску — в один, два или три слоя. Защищаем зоны примыкания и следим за ровными границами."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              title="Краска требует идеальной подготовки"
              description="Краска не скрывает ничего: ни волну на стене, ни след шпателя. Зато при правильной подготовке даёт ровную поверхность, которую легко обновить."
            />
            <div className="mt-8 flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                Что красим: стены, потолки, обои под покраску, откосы и короба.
                Работаем валиком и кистью — выбор зависит от площади, типа краски
                и того, жилое ли помещение.
              </p>
              <p>
                В большинстве случаев достаточно двух слоёв. Три нужны при
                переходе из тёмного в светлый, насыщенных пигментах и фактурных
                обоях. Один слой почти всегда даёт неравномерность.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="rounded-2xl border border-border overflow-hidden">
              <div className="border-b border-border bg-muted/40 px-5 py-3">
                <h2 className="font-heading font-semibold">Цены на покраску</h2>
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.name} className="border-b border-border last:border-0">
                      <td className="px-5 py-3">{row.name}</td>
                      <td className="px-5 py-3 text-right font-medium whitespace-nowrap">
                        {row.price}
                      </td>
                      <td className="px-5 py-3 text-right text-muted-foreground">
                        {row.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="border-t border-border px-5 py-4">
                <Button
                  variant="outline"
                  size="sm"
                  render={<Link href="/ceny" />}
                  nativeButton={false}
                >
                  Полный прайс
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-16">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Что входит в работу
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      <SolutionsSection data={getSolutionsForService("pokraska")!} />

      <CtaBand
        title="Рассчитаем покраску по вашей квартире"
        source="pokraska"
      />
    </>
  )
}

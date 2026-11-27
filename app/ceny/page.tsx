import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { PriceEstimate } from "@/components/site/price-estimate"
import { SectionHeading } from "@/components/site/section-heading"
import { FaqAccordion } from "@/components/site/faq-accordion"
import { priceGroups } from "@/lib/content"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

const priceFaqs = [
  {
    q: "Почему «от»?",
    a: "Честная фиксированная цифра для стены, которую никто не видел, невозможна. Точную цену даём после замера и фиксируем в договоре.",
  },
  {
    q: "Можно ли уложиться дешевле?",
    a: "Иногда да — например, если под плотные обои не нужна финишная шпаклёвка в два слоя. На замере скажем, где сократить без потери результата.",
  },
  {
    q: "Сколько стоит выезд на замер?",
    a: "Ничего. Замер и смета бесплатны — вы ничем не обязаны после них.",
  },
] as const

export const metadata: Metadata = pageMetadata({
  title: "Цены на покраску и отделку в Ярославле",
  description: "Прайс на покраску стен, шпаклёвку и художественную покраску в Ярославле. Ориентиры за м², фиксированная смета после бесплатного замера.",
  path: "/ceny",
})

export default function PricesPage() {
  return (
    <>
      <PageHero
        eyebrow="Цены"
        title="Цены на отделочные работы в Ярославле"
        description="Расценки, чтобы прикинуть бюджет заранее. Точную смету дадим после бесплатного выезда мастера и осмотра объекта."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-12">
          {priceGroups.map((group, i) => (
            <FadeIn key={group.title} delay={i * 0.05}>
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  {group.title}
                </h2>
                <div className="mt-4 overflow-hidden rounded-2xl border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/45 text-left">
                      <tr>
                        <th className="px-5 py-3 font-medium">Вид работ</th>
                        <th className="px-5 py-3 font-medium text-right">Цена</th>
                        <th className="px-5 py-3 font-medium text-right">Ед.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((row) => (
                        <tr key={row.name} className="border-t border-border">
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
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Указана стоимость работ без материалов, на уровне средних расценок по
          Ярославлю. Итоговая цена зависит от состояния поверхности, высоты
          потолков и выбранных материалов.
        </p>
      </section>

      <PriceEstimate />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              title="От чего зависит цена"
              description="Цифры в таблице — база для понятной ситуации: ровные стены, обычная высота, свободная комната."
            />
            <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
              {[
                "Состояние поверхности — вторичка со старой краской и новостройка считаются по-разному",
                "Количество слоёв — под покраску чаще два, иногда три с промежуточной шлифовкой",
                "Высота потолка — выше 3 м нужны подмости",
                "Геометрия — ниши, короба и откосы увеличивают трудоёмкость",
                "Объём — квартира целиком выгоднее одной комнаты",
              ].map((item) => (
                <li key={item} className="border-l-2 border-primary/30 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.08}>
            <SectionHeading title="Частые вопросы по цене" />
            <div className="mt-6">
              <FaqAccordion items={priceFaqs} />
            </div>
          </FadeIn>
        </div>
      </section>

      <CtaBand title="Получите фиксированную смету" source="ceny" />
    </>
  )
}

import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { steps } from "@/lib/content"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Как мы работаем — этапы от заявки до сдачи",
  description: "Этапы покраски и отделки в Ярославле: замер, смета, подготовка, работы, приёмка и гарантия. Что требуется от заказчика.",
  path: "/etapy",
})

const details = [
  {
    title: "Заявка и выезд на замер",
    text: "Созваниваемся, уточняем помещение и площадь, называем ориентир ещё до выезда. На объекте проверяем геометрию, влажность, прочность основания и старые покрытия — от этого сильнее всего зависит цена.",
  },
  {
    title: "Смета и подбор материалов",
    text: "Фиксируем объём в м², перечень операций и стоимость. Материалы — сами по нашему списку или через нас по чеку. Смета не меняется, если не меняется объём; скрытые дефекты согласуем отдельно до работ.",
  },
  {
    title: "Подготовка помещения и стен",
    text: "Укрываем полы и мебель, снимаем старые покрытия, расшиваем трещины, грунтуем, при необходимости выравниваем штукатуркой.",
  },
  {
    title: "Основные работы",
    text: "Под покраску стены выводятся в высокое качество и шлифуются под контрольным светом. Между слоями выдерживаем сушку — спешка здесь чаще всего приводит к переделке.",
  },
  {
    title: "Приёмка, уборка и гарантия",
    text: "Смотрим стены при боковом свете, устраняем замечания, выносим мусор. На работы даём гарантию 24 месяца.",
  },
]

export default function StagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Этапы"
        title="Как мы работаем"
        description="Никаких сюрпризов в процессе: что происходит на каждом этапе, сколько это занимает и что нужно от вас."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <FadeIn key={step.n} delay={i * 0.04}>
              <li className="rounded-2xl border border-border bg-muted/25 p-5 h-full">
                <p className="font-heading text-2xl text-primary/40">{step.n}</p>
                <h2 className="mt-2 font-heading text-base font-semibold">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </li>
            </FadeIn>
          ))}
        </ol>

        <div className="mt-16 flex flex-col gap-10">
          {details.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.04}>
              <article className="grid gap-3 border-t border-border pt-8 lg:grid-cols-[240px_1fr]">
                <h3 className="font-heading text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-16 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold">
              Что требуется от вас
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-muted-foreground">
              {[
                "Доступ в помещение, электричество и вода",
                "Решение по цвету и материалам — или доверить нам",
                "Помещение без крупной мебели (мелочи укроем сами)",
                "Один контактный человек для согласований",
              ].map((item) => (
                <li key={item} className="border-l-2 border-primary/40 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      <CtaBand source="etapy" />
    </>
  )
}

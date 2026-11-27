import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { SectionHeading } from "@/components/site/section-heading"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Гарантия на отделочные работы — 24 месяца",
  description: "Гарантия 24 месяца на покраску и отделку в Ярославле: что покрывается, что нет, как заявить о дефекте.",
  path: "/garantiya",
})

export default function GuaranteePage() {
  return (
    <>
      <PageHero
        eyebrow="Гарантия"
        title={`Гарантия ${site.guaranteeMonths} месяца на наши работы`}
        description="Понятная договорённость: что переделаем бесплатно, в какой срок и в каких случаях. Без юридического тумана."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <FadeIn>
          <Alert>
            <AlertTitle>Срок — {site.guaranteeMonths} месяца с приёмки</AlertTitle>
            <AlertDescription>
              Отсчёт идёт от подписания акта или от даты фактического завершения,
              если акт не подписывался. Если дефект из-за нарушения технологии с
              нашей стороны — переделываем за свой счёт, включая материалы на
              переделку.
            </AlertDescription>
          </Alert>
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading title="На что распространяется" />
            <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
              {[
                "Отслоение шпаклёвки, бухтение, вспучивание покрытия",
                "Полосы, непрокрасы и разнотон на окрашенной поверхности",
                "Заметные наплывы, следы шпателя и валика при нормальном свете",
                "Отклонения геометрии сверх допусков в смете",
                "Расхождение швов обоев, пузыри и отклеивание полотна",
              ].map((item) => (
                <li key={item} className="border-l-2 border-primary pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.08}>
            <SectionHeading title="Что в гарантию не входит" />
            <ul className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
              {[
                "Механические повреждения: удары мебелью, царапины, сколы",
                "Последствия залива, протечек, конденсата от вентиляции",
                "Постоянная влажность выше нормы без работающей вытяжки",
                "Брак материалов, на которых настоял заказчик вопреки письменному возражению",
                "Трещины от усадки новостройки при отказе от армирования",
                "Изменения, внесённые другими исполнителями после сдачи",
              ].map((item) => (
                <li key={item} className="border-l-2 border-border pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-16 max-w-3xl">
            <SectionHeading
              title="Как заявить о дефекте"
              description="Опишите проблему, приложите фото — общий план и крупный план. В течение 3 рабочих дней связываемся и договариваемся о выезде."
            />
            <ol className="mt-6 flex flex-col gap-3 text-sm">
              {[
                "Напишите через форму на сайте или позвоните",
                "Приложите фотографии дефекта",
                "Осмотр бесплатный",
                "Если случай гарантийный — согласуем дату переделки",
                "Локальная подкраска — 1–2 дня, переделка стены — до недели",
              ].map((item, i) => (
                <li key={item} className="flex gap-3">
                  <span className="font-heading text-primary font-semibold">
                    {i + 1}.
                  </span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      </section>

      <CtaBand source="garantiya" />
    </>
  )
}

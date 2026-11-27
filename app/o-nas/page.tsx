import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { FounderBlock } from "@/components/site/founder-block"
import { SectionHeading } from "@/components/site/section-heading"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "О нас — мастера покраски с опытом 20 лет",
  description: "artwurt.: от уличного граффити к профессиональной покраске квартир и офисов в Ярославле. Команда мастеров, гармония цвета, гарантия 24 месяца.",
  path: "/o-nas",
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="О компании"
        title={`${site.name} — мастера финишной отделки`}
        description={`С 2006 года занимаемся покраской, шпаклёвкой и декоративной отделкой квартир и домов в Ярославле.`}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              title="Только финишная отделка — и ничего лишнего"
              description="Мы специализируемся на шпаклёвке, подготовке и покраске. Это позволяет глубже разбираться в материалах и держать одинаково высокое качество на каждом объекте."
            />
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Постоянный состав без случайного субподряда: на отделку приезжают
              те же мастера, которые были у вас на замере. Перед стартом
              согласуем материалы, объём и сроки — и фиксируем всё в договоре.
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: `${site.experienceYears}`, label: "лет опыта" },
                { value: `${site.guaranteeMonths}`, label: "мес. гарантии" },
                { value: "3", label: "направления работ" },
                { value: "100%", label: "работы по договору" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-muted/30 p-6"
                >
                  <p className="font-heading text-3xl font-semibold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Гарантия на работы",
                text: "Срок и порядок устранения недочётов прописываем в договоре до начала работ.",
              },
              {
                title: "Чистота и защита",
                text: "Закрываем полы, мебель и технику плёнкой, убираем мусор ежедневно.",
              },
              {
                title: "Смета без сюрпризов",
                text: "Стоимость и объём согласовываем на замере — до начала отделки.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border p-5"
              >
                <h3 className="font-heading text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      <FounderBlock />

      <CtaBand source="o-nas" />
    </>
  )
}

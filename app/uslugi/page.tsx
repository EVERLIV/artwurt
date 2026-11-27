import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { services } from "@/lib/content"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Услуги: покраска, отделка, художественная покраска",
  description: "Покраска помещений, техническая отделка и художественная покраска в Ярославле. Заказ отдельно или под ключ — от мастеров с опытом 20 лет.",
  path: "/uslugi",
})

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Услуги"
        title="Шпаклёвка, покраска и декоративные эффекты"
        description="Каждую услугу можно заказать отдельно или собрать в единый цикл финишной отделки — от подготовки поверхности до покраски стен в Ярославле."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-8">
          {services.map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.06}>
              <article className="grid gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-heading text-2xl font-semibold tracking-tight">
                      {service.title}
                    </h2>
                    <Badge variant="secondary">от {service.priceFrom} ₽/м²</Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    Подробнее об услуге
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-sm font-medium">Что входит</p>
                  <ul className="flex flex-col gap-2">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="border-l-2 border-primary/30 pl-3 text-sm text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <CtaBand
        title="Подберём состав работ под ваш объект"
        source="uslugi"
      />
    </>
  )
}

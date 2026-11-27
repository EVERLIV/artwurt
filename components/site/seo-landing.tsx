import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LeadForm } from "@/components/site/lead-form"
import { TableOfContents } from "@/components/site/table-of-contents"
import { FaqAccordion } from "@/components/site/faq-accordion"
import {
  buildServiceJsonLd,
  districts,
  type SeoLanding as SeoLandingType,
} from "@/lib/seo-landings"
import { site } from "@/lib/site"

export function SeoLandingView({ page }: { page: SeoLandingType }) {
  const jsonLd = buildServiceJsonLd(page)
  const showDistricts = page.toc.some((t) => t.id === "rayony")

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:items-start">
          <aside className="lg:sticky lg:top-24">
            <TableOfContents items={page.toc} />
          </aside>

          <div className="flex min-w-0 flex-col gap-12">
            <header className="flex flex-col gap-4 border-b border-border pb-8">
              <Badge variant="secondary" className="w-fit">
                {page.serviceType} · {page.areaName}
              </Badge>
              <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {page.h1}
              </h1>
              <p className="max-w-3xl text-lg text-muted-foreground leading-relaxed">
                {page.intro}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  size="lg"
                  render={<Link href="#zayavka" />}
                  nativeButton={false}
                >
                  Бесплатный замер
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href="/ceny" />}
                  nativeButton={false}
                >
                  Смотреть прайс
                </Button>
              </div>
              <dl className="mt-2 grid gap-3 sm:grid-cols-3 text-sm">
                <div className="rounded-xl border border-border p-3">
                  <dt className="text-muted-foreground">Цена от</dt>
                  <dd className="font-heading text-lg font-semibold">
                    {Math.min(...page.offers.map((o) => o.priceFrom))} ₽/{page.offers[0]?.unit}
                  </dd>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <dt className="text-muted-foreground">Гарантия</dt>
                  <dd className="font-heading text-lg font-semibold">
                    {site.guaranteeMonths} мес.
                  </dd>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <dt className="text-muted-foreground">Подрядчик</dt>
                  <dd className="font-heading text-lg font-semibold">{site.name}</dd>
                </div>
              </dl>
            </header>

            {page.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 flex flex-col gap-3"
              >
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                {section.body.map((p) => (
                  <p key={p} className="text-muted-foreground leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <section id="ceny" className="scroll-mt-28 flex flex-col gap-4">
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Цены: {page.serviceType}
              </h2>
              <p className="text-sm text-muted-foreground">
                Стоимость работ без материалов. Услуга «{page.serviceType}»,
                регион «{page.areaName}». Точную смету фиксируем после замера.
              </p>
              <div className="overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-left">
                    <tr>
                      <th className="px-4 py-3 font-medium">Наименование услуги</th>
                      <th className="px-4 py-3 font-medium text-right">Цена от</th>
                      <th className="px-4 py-3 font-medium text-right">Ед.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.offers.map((offer) => (
                      <tr key={offer.name} className="border-t border-border">
                        <td className="px-4 py-3">
                          <div className="font-medium">{offer.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {offer.description}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap font-medium">
                          {offer.priceFrom} ₽
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground">
                          {offer.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {showDistricts ? (
              <section id="rayony" className="scroll-mt-28 flex flex-col gap-4">
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  Районы Ярославля
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Выезжаем во все районы города. Отдельные SEO-страницы помогают
                  быстро найти услугу по району:
                </p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {districts.map((d) => {
                    const href =
                      page.serviceSlug === "otdelka"
                        ? `/otdelka-${d.slug}-yaroslavl`
                        : `/pokraska-sten-${d.slug}-yaroslavl`
                    return (
                      <li key={d.slug}>
                        <Link
                          href={href}
                          className="block rounded-xl border border-border px-4 py-3 text-sm hover:border-primary/40"
                        >
                          <span className="font-medium">{d.name}</span>
                          <span className="mt-1 block text-muted-foreground">
                            {d.note}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ) : null}

            <section id="faq" className="scroll-mt-28 flex flex-col gap-4">
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Вопросы и ответы
              </h2>
              <FaqAccordion items={page.faqs} />
            </section>

            <section
              id="zayavka"
              className="scroll-mt-28 grid gap-6 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8 lg:grid-cols-2"
            >
              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  Заявка на замер — {page.areaName}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Услуга: <strong>{page.serviceType}</strong>. Перезвоним,
                  уточним адрес в {page.areaName} и согласуем выезд. Телефон:{" "}
                  <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                    {site.phone}
                  </a>
                </p>
                {page.related.length ? (
                  <ul className="flex flex-col gap-1 text-sm">
                    {page.related.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className="text-primary hover:underline">
                          {r.label} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <LeadForm
                source={`seo:${page.slug}`}
                defaultMessage={`Интересует: ${page.h1}`}
              />
            </section>
          </div>
        </div>
      </article>
    </>
  )
}

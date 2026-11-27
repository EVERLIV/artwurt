import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  CheckIcon,
  PaintbrushIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TimerIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import HalftoneBackground from "@/components/kokonutui/halftone-background"
import { ArticlesSection } from "@/components/site/articles-section"
import { BrandWordmark } from "@/components/site/brand-mark"
import { ColorPersonalityPicker } from "@/components/site/color-personality"
import { LeadButton } from "@/components/site/lead-dialog"
import { ContactSupportSection } from "@/components/site/contact-support-section"
import { FadeIn } from "@/components/site/fade-in"
import { FaqAccordion } from "@/components/site/faq-accordion"
import { PortfolioCard } from "@/components/site/portfolio-card"
import { ReviewsSection } from "@/components/site/reviews-section"
import { SectionHeading } from "@/components/site/section-heading"
import { StartCtaSection } from "@/components/site/start-cta-section"
import {
  faqs,
  portfolio,
  services,
  steps,
  trustPoints,
  whyUs,
} from "@/lib/content"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: `${site.name} — покраска помещений в Ярославле`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "покраска помещений Ярославль",
    "покраска стен Ярославль",
    "отделка квартир Ярославль",
    "художественная покраска Ярославль",
  ],
})

export default function HomePage() {
  return (
    <>
      {/* Hero — green primary + Kokonut halftone sphere */}
      <HalftoneBackground
        className="min-h-[min(92svh,860px)] items-stretch bg-[oklch(0.32_0.055_195)] text-[oklch(0.92_0.02_100)]"
        src="/logo-cat-v3.png"
        cell={10}
        angle={45}
        loupe
      >
        <div className="relative z-10 mx-auto flex w-full min-h-[min(88svh,780px)] max-w-6xl flex-col justify-end gap-7 px-4 pb-14 pt-[46svh] md:justify-center md:px-6 md:py-24 md:pt-24">
          <BrandWordmark className="text-white/90 [&_span]:text-white" size="lg" />
          <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            Покраска помещений в{" "}
            <span className="stroke-underline">Ярославле</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/85">
            Техническая отделка и художественная покраска от мастеров с опытом{" "}
            {site.experienceYears} лет. Фиксированная смета и гарантия{" "}
            {site.guaranteeMonths} месяца.
          </p>
          <div className="flex flex-wrap gap-3">
            <LeadButton
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              opts={{ source: "home-hero" }}
            >
              Бесплатный замер
            </LeadButton>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              render={<Link href="/raboty" />}
              nativeButton={false}
            >
              Примеры работ
            </Button>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            <span>Без субподряда</span>
            <span>Смета до старта</span>
            <span>Ярославль и область</span>
          </div>
        </div>
      </HalftoneBackground>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.05}>
              <div className="flex flex-col gap-2 border-l-2 border-primary/40 pl-4 py-1">
                <p className="font-heading text-base font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Услуги"
            title="Три направления финишной отделки"
            description="Можно заказать всё под ключ или отдельный вид работ — под ваш этап ремонта в Ярославле."
          />
        </FadeIn>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.08}>
              <Link
                href={service.href}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-muted/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {i === 0 ? (
                      <PaintbrushIcon />
                    ) : i === 1 ? (
                      <TimerIcon />
                    ) : (
                      <SparklesIcon />
                    )}
                  </span>
                  <Badge variant="secondary">от {service.priceFrom} ₽/м²</Badge>
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-heading text-xl font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Подробнее
                  <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/35">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="Почему мы"
              title="Отделку делает постоянная бригада мастеров"
              description={`Работаем в Ярославле ${site.experienceYears} лет. На объект приезжают те же люди, что были на замере — без случайного субподряда.`}
            />
          </FadeIn>
          <div className="flex flex-col gap-6">
            {whyUs.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckIcon className="size-4" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Процесс"
            title="От заявки до сдачи — пять понятных шагов"
            description="Никаких сюрпризов: смета до старта, сроки по договору, приёмка при боковом свете."
          />
        </FadeIn>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <FadeIn key={step.n} delay={i * 0.05}>
              <li className="flex flex-col gap-3">
                <span className="font-heading text-3xl font-semibold text-primary/35">
                  {step.n}
                </span>
                <h3 className="font-heading text-base font-semibold">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </li>
            </FadeIn>
          ))}
        </ol>
        <div className="mt-8">
          <Button
            variant="outline"
            render={<Link href="/etapy" />}
            nativeButton={false}
          >
            Подробно о каждом этапе
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </section>

      <section className="border-y border-border bg-muted/25">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <FadeIn>
              <SectionHeading
                eyebrow="Портфолио"
                title="Примеры работ в Ярославле"
                description="Квартиры, офисы, бары и магазины — покраска и художественная отделка."
              />
            </FadeIn>
            <FadeIn delay={0.08}>
              <Button
                variant="outline"
                render={<Link href="/raboty" />}
                nativeButton={false}
              >
                Все работы
              </Button>
            </FadeIn>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio
              .filter((item) => ["3", "4", "6"].includes(item.id))
              .map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.07}>
                <PortfolioCard {...item} heading="h3" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ColorPersonalityPicker />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              eyebrow="Спокойствие"
              title="Работаем так, чтобы за отделку не пришлось переживать"
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheckIcon,
                  title: "Гарантия на работы",
                  text: "Срок в договоре, недочёты устраняем за свой счёт.",
                  href: "/garantiya",
                },
                {
                  icon: PaintbrushIcon,
                  title: "Фиксированная смета",
                  text: "Согласуем до начала — без сюрпризов в процессе.",
                  href: "/ceny",
                },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex flex-col gap-2 rounded-xl border border-border p-5 hover:border-primary/40"
                >
                  <item.icon className="text-primary" />
                  <h3 className="font-heading font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </Link>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow="FAQ" title="Частые вопросы" />
            <div className="mt-6 w-full">
              <FaqAccordion items={faqs.slice(0, 4)} />
            </div>
            <div className="mt-4">
              <Link
                href="/faq"
                className="text-sm font-medium text-primary hover:underline"
              >
                Все вопросы и ответы →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <ReviewsSection />
      <ArticlesSection />
      <ContactSupportSection />
      <StartCtaSection />
    </>
  )
}

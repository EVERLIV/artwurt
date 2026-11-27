import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FaqAccordion } from "@/components/site/faq-accordion"
import { faqs } from "@/lib/content"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Вопросы и ответы о покраске и отделке",
  description: "FAQ: сроки покраски, расчёт стоимости, гарантия, работа в жилой квартире, материалы — ответы для заказчиков в Ярославле.",
  path: "/faq",
})

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Отвечаем на частые вопросы"
        description="Сроки, оплата, гарантия, работа в жилой квартире и выезд по области."
        actions={false}
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <FaqAccordion items={faqs} />
      </section>

      <CtaBand source="faq" />
    </>
  )
}

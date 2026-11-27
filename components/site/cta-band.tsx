import { LeadForm } from "@/components/site/lead-form"
import { FadeIn } from "@/components/site/fade-in"

type CtaBandProps = {
  title?: string
  description?: string
  source?: string
}

export function CtaBand({
  title = "Рассчитаем отделку по вашей квартире",
  description = "Оставьте имя и телефон — перезвоним, уточним задачу и договоримся о выезде. Замер и смета бесплатные, цену фиксируем в договоре.",
  source = "cta",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-y border-border bg-primary text-primary-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, oklch(0.55 0.08 195 / 0.5), transparent 50%), radial-gradient(ellipse at 90% 100%, oklch(0.45 0.06 80 / 0.35), transparent 45%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
        <FadeIn>
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="max-w-md text-primary-foreground/80 leading-relaxed">
              {description}
            </p>
            <ul className="flex flex-col gap-2 text-sm text-primary-foreground/75">
              <li>— Мастера с опытом 20 лет, без случайного субподряда</li>
              <li>— Оплата по этапам, гарантия 24 месяца</li>
              <li>— Ярославль и Ярославская область</li>
            </ul>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="rounded-2xl bg-background p-6 text-foreground shadow-xl sm:p-8">
            <LeadForm compact source={source} />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

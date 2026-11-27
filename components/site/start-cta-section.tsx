"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/site/fade-in"
import { LeadButton } from "@/components/site/lead-dialog"

export function StartCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
      <FadeIn>
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-muted/50 px-6 py-12 text-center sm:px-10 sm:py-14">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Начните с бесплатного замера сегодня
          </h2>
          <p className="max-w-xl text-muted-foreground leading-relaxed">
            Выезд мастера, смета и консультация по материалам — без обязательств.
            Цену фиксируем в договоре до старта работ.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <LeadButton size="lg" opts={{ source: "start-cta" }}>
              Бесплатный замер
            </LeadButton>
            <Button
              size="lg"
              variant="outline"
              className="bg-card"
              render={<Link href="/ceny" />}
              nativeButton={false}
            >
              Смотреть цены
            </Button>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}

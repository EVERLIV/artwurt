"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/site/fade-in"
import { LeadButton } from "@/components/site/lead-dialog"
import { cn } from "@/lib/utils"

type PageHeroProps = {
  eyebrow?: string
  title: string
  description: string
  className?: string
  actions?: boolean
}

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  actions = true,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border bg-muted/30",
        className
      )}
    >
      <div
        aria-hidden
        className="plaster-grain pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6 sm:py-20">
        <FadeIn>
          <div className="flex max-w-3xl flex-col gap-4">
            {eyebrow ? (
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
            {actions ? (
              <div className="flex flex-wrap gap-3 pt-2">
                <LeadButton size="lg" opts={{ source: "page-hero" }}>
                  Бесплатный замер
                </LeadButton>
                <Button
                  size="lg"
                  variant="outline"
                  render={<Link href="/ceny" />}
                  nativeButton={false}
                >
                  Смотреть цены
                </Button>
              </div>
            ) : null}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

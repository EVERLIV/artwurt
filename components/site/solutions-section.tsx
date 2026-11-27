"use client"

import Image from "next/image"
import { LeafIcon, SparklesIcon, ShieldCheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { LeadButton } from "@/components/site/lead-dialog"
import { SectionHeading } from "@/components/site/section-heading"
import type { ServiceSolutions } from "@/lib/solutions"

type SolutionsSectionProps = {
  data: ServiceSolutions
}

export function SolutionsSection({ data }: SolutionsSectionProps) {
  return (
    <section className="border-y border-border bg-muted/25">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          eyebrow={data.eyebrow}
          title={data.title}
          description={data.intro}
        />

        <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <LeafIcon className="size-4 text-primary" />
            Эко-материалы
          </span>
          <span className="inline-flex items-center gap-1.5">
            <SparklesIcon className="size-4 text-primary" />
            Чистота на объекте
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheckIcon className="size-4 text-primary" />
            Фиксируем состав в смете
          </span>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.variants.map((variant) => (
            <article
              key={variant.id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={variant.image}
                  alt={variant.title}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Эко</Badge>
                  <Badge variant="outline">Чистая работа</Badge>
                </div>
                <h3 className="font-heading text-xl font-semibold tracking-tight">
                  {variant.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {variant.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Материалы: </span>
                  {variant.materials}
                </p>
                <p className="text-xs text-primary">{variant.eco}</p>
                <div className="mt-auto pt-2">
                  <LeadButton
                    className="w-full"
                    opts={{
                      service: data.serviceSlug,
                      want: variant.title,
                      source: `want:${variant.id}`,
                    }}
                  >
                    Хочу такую
                  </LeadButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

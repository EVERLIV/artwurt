"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { StarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { FadeIn } from "@/components/site/fade-in"
import { LeadButton } from "@/components/site/lead-dialog"
import { ReviewSourceLogo } from "@/components/site/review-source-logos"
import {
  reviews,
  reviewSources,
  reviewStats,
  reviewTopics,
  type Review,
} from "@/lib/social-proof"
import { cn } from "@/lib/utils"

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-primary" aria-label={`${value} из 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={cn(
            "size-3.5",
            i < Math.round(value) ? "fill-primary" : "fill-transparent opacity-30"
          )}
        />
      ))}
    </span>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src={review.avatar}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-xl object-cover"
            unoptimized
          />
          <div>
            <p className="font-medium text-foreground">{review.name}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>{review.date}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <ReviewSourceLogo source={review.source} size={14} />
                <span>{review.source}</span>
              </span>
            </p>
          </div>
        </div>
        <Stars value={review.rating} />
      </div>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {review.text}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {review.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>
    </article>
  )
}

export function ReviewsSection() {
  const [source, setSource] = useState<string>("all")
  const [topic, setTopic] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return reviews.filter((r) => {
      const bySource =
        source === "all" ||
        (source === "yandex" && r.source === "Яндекс") ||
        (source === "2gis" && r.source === "2ГИС") ||
        (source === "avito" && r.source === "Авито")
      const byTopic = !topic || r.tags.includes(topic)
      return bySource && byTopic
    })
  }, [source, topic])

  return (
    <section className="border-y border-border bg-muted/25">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <FadeIn>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Отзывы
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Что говорят о{" "}
                <span className="text-primary">покраске</span> у нас
              </h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Stars value={reviewStats.rating} />
                <span className="font-heading text-lg font-semibold text-foreground">
                  {reviewStats.rating}
                </span>
                <span>· {reviewStats.count} отзывов</span>
              </div>
            </div>
            <LeadButton variant="outline" opts={{ source: "reviews" }}>
              Оставить отзыв
            </LeadButton>
          </div>
        </FadeIn>

        <div className="mt-8 flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {reviewSources.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSource(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors",
                  source === item.id
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                )}
              >
                {item.id !== "all" ? (
                  <span className="inline-flex items-center gap-1.5">
                    <ReviewSourceLogo source={item.id} size={16} />
                    <span>{item.label}</span>
                  </span>
                ) : (
                  item.label
                )}
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-xs",
                    source === item.id
                      ? "bg-primary-foreground/15"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  ★ {item.rating}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {reviewTopics.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic((t) => (t === item ? null : item))}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-sm transition-colors",
                  topic === item
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-8">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-3">
              {filtered.map((review) => (
                <CarouselItem
                  key={review.id}
                  className="basis-[85%] pl-3 sm:basis-1/2 lg:basis-1/3"
                >
                  <ReviewCard review={review} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-6 flex items-center justify-end gap-2">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              По этому фильтру пока нет отзывов — сбросьте тему или источник.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}

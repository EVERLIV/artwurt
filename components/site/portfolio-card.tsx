"use client"

import { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type PortfolioCardProps = {
  title: string
  area: string
  type: string
  meters: string
  text: string
  image?: string
  tone: string
  heading?: "h2" | "h3"
  className?: string
}

export function PortfolioCard({
  title,
  area,
  type,
  meters,
  text,
  image,
  tone,
  heading = "h2",
  className,
}: PortfolioCardProps) {
  const [failed, setFailed] = useState(false)
  const Heading = heading
  const showImage = Boolean(image) && !failed

  return (
    <article
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card h-full flex flex-col",
        className
      )}
    >
      <div className={cn("aspect-[4/3] relative bg-gradient-to-br", tone)}>
        {showImage ? (
          <Image
            src={image!}
            alt={title}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 plaster-grain opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
          <Badge>{type}</Badge>
          <Badge variant="secondary">{meters}</Badge>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-5 flex-1">
        <Heading className="font-heading text-lg font-semibold">{title}</Heading>
        <p className="text-xs text-muted-foreground">{area}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
      </div>
    </article>
  )
}

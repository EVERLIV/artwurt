import Image from "next/image"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

type BrandMarkProps = {
  className?: string
  size?: number
}

export function BrandMark({ className, size = 56 }: BrandMarkProps) {
  return (
    <Image
      src="/logo-cat-v3.png"
      alt=""
      width={size}
      height={size}
      unoptimized
      priority
      className={cn("shrink-0 object-contain", className)}
      aria-hidden
    />
  )
}

/** Wordmark: lowercase artwurt. with a styled trailing period */
export function BrandWordmark({
  className,
  size = "md",
}: {
  className?: string
  size?: "sm" | "md" | "lg"
}) {
  return (
    <span
      className={cn(
        "font-heading font-semibold lowercase tracking-[-0.03em] text-foreground",
        size === "sm" && "text-base",
        size === "md" && "text-lg",
        size === "lg" && "text-2xl sm:text-3xl",
        className
      )}
    >
      artwurt
      <span className="text-primary" aria-hidden>
        .
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  )
}

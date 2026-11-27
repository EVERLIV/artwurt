"use client"

import { useState } from "react"
import { PortfolioCard } from "@/components/site/portfolio-card"
import { portfolio, portfolioCategories } from "@/lib/content"
import { cn } from "@/lib/utils"

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof portfolioCategories)[number]>("Все")

  const items =
    active === "Все"
      ? portfolio
      : portfolio.filter((item) => item.category === active)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {portfolioCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-sm transition-colors",
              active === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <PortfolioCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  )
}

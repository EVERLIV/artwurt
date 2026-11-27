"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  PhoneIcon,
  FileTextIcon,
  ArrowRightIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BrandMark, BrandWordmark } from "@/components/site/brand-mark"
import { LeadButton } from "@/components/site/lead-dialog"
import { nav, site } from "@/lib/site"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <BrandMark size={34} className="size-[34px]" />
          <BrandWordmark />
        </Link>

        <nav className="hidden items-center gap-5 md:flex xl:gap-6">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-heading text-sm font-semibold tracking-tight transition-colors",
                  active
                    ? "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label.toLowerCase()}
                <span className="text-primary">.</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden lg:inline-flex"
            render={<a href={site.phoneHref} />}
            nativeButton={false}
          >
            <PhoneIcon data-icon="inline-start" />
            {site.phone}
          </Button>
          <LeadButton size="sm" className="hidden sm:inline-flex" opts={{ source: "header" }}>
            Заявка
          </LeadButton>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="md:hidden font-heading text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
              aria-label="Открыть меню"
            >
              меню
              <span className="text-primary">.</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,22rem)] gap-0 border-l border-border bg-background p-0"
            >
              <SheetHeader className="gap-2 border-b border-border px-5 py-5">
                <SheetTitle className="flex items-center gap-2">
                  <BrandMark size={34} className="size-[34px]" />
                  <BrandWordmark />
                </SheetTitle>
                <SheetDescription>
                  Покраска и финишная отделка в Ярославле
                </SheetDescription>
              </SheetHeader>

              <nav className="flex flex-1 flex-col px-5 py-2">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group border-b border-border py-4 font-heading text-2xl font-semibold tracking-tight text-foreground"
                  >
                    <span className="inline-flex items-baseline">
                      <span>{item.label.toLowerCase()}</span>
                      <span className="inline-flex tracking-normal text-primary">
                        <span>.</span>
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            aria-hidden
                            className="inline-block opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:animate-[menu-dot-bounce_0.55s_ease-in-out_infinite] group-focus-visible:opacity-100 group-focus-visible:animate-[menu-dot-bounce_0.55s_ease-in-out_infinite]"
                            style={{ animationDelay: `${i * 0.12}s` }}
                          >
                            .
                          </span>
                        ))}
                      </span>
                    </span>
                  </Link>
                ))}
                <div className="border-b border-border py-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Режим работы
                  </p>
                  <p className="mt-1 text-sm text-foreground">{site.workHours}</p>
                </div>
              </nav>

              <SheetFooter className="gap-2 border-t border-border p-4">
                <Button
                  size="lg"
                  className="w-full"
                  render={<a href={site.phoneHref} />}
                  nativeButton={false}
                >
                  <PhoneIcon data-icon="inline-start" />
                  {site.phone}
                </Button>
                <LeadButton
                  size="lg"
                  variant="outline"
                  className="w-full"
                  opts={{ source: "mobile-menu" }}
                  onClick={() => setOpen(false)}
                >
                  <FileTextIcon data-icon="inline-start" />
                  Оставить заявку
                  <ArrowRightIcon data-icon="inline-end" />
                </LeadButton>
                <p className="text-center text-xs text-muted-foreground">
                  {site.city} и область · гарантия {site.guaranteeMonths} мес.
                </p>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

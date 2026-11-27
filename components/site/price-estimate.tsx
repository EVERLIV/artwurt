"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useSpring, useTransform } from "motion/react"
import { LeadButton } from "@/components/site/lead-dialog"
import {
  computeEstimate,
  estimatePaces,
  estimateScopes,
  estimateServices,
  formatRub,
  type EstimatePaceId,
  type EstimateScopeId,
  type EstimateServiceId,
} from "@/lib/price-estimate"
import { cn } from "@/lib/utils"

function MenuPick({
  label,
  active,
  onClick,
  hint,
}: {
  label: string
  active: boolean
  onClick: () => void
  hint?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group flex w-full items-baseline justify-between gap-4 border-b border-border py-3 text-left transition-colors",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )}
    >
      <span className="inline-flex min-w-0 items-baseline font-heading text-xl font-semibold tracking-tight sm:text-2xl">
        <span className="truncate">{label}</span>
        <span
          className={cn(
            "inline-flex shrink-0 tracking-normal",
            active ? "text-primary" : "text-border"
          )}
        >
          <span>.</span>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              className={cn(
                "inline-block transition-opacity duration-200",
                active
                  ? "animate-[menu-dot-bounce_0.55s_ease-in-out_infinite] opacity-100"
                  : "opacity-0 group-hover:opacity-40"
              )}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              .
            </span>
          ))}
        </span>
      </span>
      {hint ? (
        <span
          className={cn(
            "shrink-0 text-xs tracking-wide",
            active ? "text-primary/80" : "text-muted-foreground/80"
          )}
        >
          {hint}
        </span>
      ) : null}
    </button>
  )
}

function AnimatedTotal({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 90, damping: 18, mass: 0.6 })
  const display = useTransform(spring, (v) => formatRub(Math.round(v)))
  const [text, setText] = useState(formatRub(value))

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  useEffect(() => {
    const unsub = display.on("change", (v) => setText(v))
    return () => unsub()
  }, [display])

  return (
    <span className="tabular-nums">
      от {text}&nbsp;₽
    </span>
  )
}

export function PriceEstimate() {
  const [serviceId, setServiceId] =
    useState<EstimateServiceId>("komplekt")
  const [scopeId, setScopeId] = useState<EstimateScopeId>("room")
  const [customM2, setCustomM2] = useState(40)
  const [paceId, setPaceId] = useState<EstimatePaceId>("normal")

  const estimate = computeEstimate({
    serviceId,
    scopeId,
    customM2,
    paceId,
  })

  const wantLine = [
    estimate.service.label,
    `${estimate.m2} м²`,
    estimate.pace.label,
  ].join(" · ")

  return (
    <section className="border-y border-border bg-secondary/35">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Черновик сметы
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            прикинуть<span className="text-primary">.</span>
          </h2>
          <p className="mt-3 max-w-md text-muted-foreground leading-relaxed">
            Три выбора — и ориентир «от». Не прайс-робот: живая прикидка по
            нашим расценкам. Точную цифру зафиксируем после замера.
          </p>

          <div className="mt-10">
            <p className="font-heading text-base font-semibold tracking-tight">
              услуга<span className="text-primary">.</span>
            </p>
            <div className="mt-1 border-t border-border">
              {estimateServices.map((item) => (
                <MenuPick
                  key={item.id}
                  label={item.label}
                  hint={item.hint}
                  active={serviceId === item.id}
                  onClick={() => setServiceId(item.id)}
                />
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="font-heading text-base font-semibold tracking-tight">
              объём<span className="text-primary">.</span>
            </p>
            <div className="mt-1 border-t border-border">
              {estimateScopes.map((item) => (
                <MenuPick
                  key={item.id}
                  label={item.label}
                  hint={item.id === "custom" ? "м²" : `${item.m2} м²`}
                  active={scopeId === item.id}
                  onClick={() => setScopeId(item.id)}
                />
              ))}
            </div>
            <AnimatePresence initial={false}>
              {scopeId === "custom" ? (
                <motion.div
                  key="custom-m2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <label className="mt-4 flex items-baseline gap-3 border-b border-border pb-2">
                    <span className="font-heading text-lg font-semibold tracking-tight text-muted-foreground">
                      площадь
                      <span className="text-primary">.</span>
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={400}
                      value={customM2}
                      onChange={(e) =>
                        setCustomM2(Number(e.target.value) || 0)
                      }
                      className="w-full bg-transparent text-right font-heading text-2xl font-semibold tracking-tight text-foreground outline-none"
                    />
                    <span className="text-sm text-muted-foreground">м²</span>
                  </label>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="mt-8">
            <p className="font-heading text-base font-semibold tracking-tight">
              сроки
              <span className="text-primary">.</span>
              <span className="ml-2 font-sans text-xs font-normal text-muted-foreground">
                быстрее — чуть дороже
              </span>
            </p>
            <div className="mt-1 border-t border-border">
              {estimatePaces.map((item) => (
                <MenuPick
                  key={item.id}
                  label={item.label}
                  hint={
                    item.mult === 1
                      ? item.hint
                      : `${item.hint} · +${Math.round((item.mult - 1) * 100)}%`
                  }
                  active={paceId === item.id}
                  onClick={() => setPaceId(item.id)}
                />
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Ориентир
            </p>
            <p className="mt-4 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {estimate.ready ? (
                <AnimatedTotal value={estimate.total} />
              ) : (
                <span className="text-muted-foreground">укажите м²</span>
              )}
            </p>
            <ul className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground">
              <li>
                ~ {formatRub(estimate.perM2 || estimate.service.rate)} ₽/м² ·{" "}
                {estimate.m2 || "—"} м²
              </li>
              <li>
                {estimate.pace.hint}
                {estimate.pace.mult > 1
                  ? ` · надбавка за темп +${Math.round((estimate.pace.mult - 1) * 100)}%`
                  : " · без надбавки за темп"}
              </li>
              <li>без материалов · «от», не оферта</li>
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <LeadButton
                size="lg"
                className="w-full sm:w-auto"
                opts={{
                  service: estimate.service.leadService,
                  want: wantLine,
                  source: "price-estimate",
                }}
              >
                Получить точную смету
              </LeadButton>
              <p className="text-xs text-muted-foreground">
                Замер бесплатный. В договоре цена уже фиксированная.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

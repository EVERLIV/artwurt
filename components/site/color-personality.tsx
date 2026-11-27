"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRightIcon, HandIcon } from "lucide-react"
import { LeadButton } from "@/components/site/lead-dialog"
import {
  findPersonality,
  hueToCss,
  type ColorPersonality,
} from "@/lib/color-personality"
import { cn } from "@/lib/utils"

const THUMB = 36

const SPECTRUM =
  "linear-gradient(90deg, hsl(0 70% 48%), hsl(30 75% 50%), hsl(55 78% 48%), hsl(110 45% 40%), hsl(175 45% 38%), hsl(220 55% 45%), hsl(270 45% 48%), hsl(320 55% 48%), hsl(360 70% 48%))"

export function ColorPersonalityPicker() {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const [hue, setHue] = useState(210)
  const [personality, setPersonality] = useState<ColorPersonality>(() =>
    findPersonality(210)
  )

  const applyHue = (next: number) => {
    const h = ((next % 360) + 360) % 360
    setHue(h)
    setPersonality(findPersonality(h))
  }

  const hueFromClientX = (clientX: number) => {
    const el = trackRef.current
    if (!el) return hue
    const rect = el.getBoundingClientRect()
    const t = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    return t * 360
  }

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return
      applyHue(hueFromClientX(e.clientX))
    }
    const onUp = () => {
      dragging.current = false
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pointer handlers bind once
  }, [])

  const color = hueToCss(hue, 48, 38)
  const soft = hueToCss(hue, 35, 92)

  return (
    <section className="border-y border-border bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-5">
          <p className="font-heading text-sm font-medium uppercase tracking-[0.18em] text-primary">
            Цвет и характер
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Подвиньте ползунок — узнайте, что говорит выбранный оттенок
          </h2>
          <p className="max-w-xl text-muted-foreground leading-relaxed">
            Популярная цветовая психология связывает любимый тон с чертами
            характера. Это не диагноз — игра для вдохновения перед выбором
            краски для стен.
          </p>

          <div
            className="relative mt-2 overflow-hidden rounded-2xl border border-border shadow-sm"
            style={{ background: soft }}
          >
            <div
              className="flex min-h-[220px] flex-col justify-between p-6 sm:min-h-[260px] sm:p-8"
              style={{
                background: `radial-gradient(120% 90% at 85% 20%, ${color} 0%, transparent 55%), ${soft}`,
              }}
            >
              <div
                className="size-16 rounded-2xl border border-black/10 shadow-md sm:size-20"
                style={{ background: color }}
                aria-hidden
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={personality.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="max-w-md"
                >
                  <p className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {personality.headline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-medium text-foreground">
                Палитра
              </label>
              <motion.div
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-1.5 text-xs text-muted-foreground"
                aria-hidden
              >
                <HandIcon className="size-3.5 text-primary" />
                <span>Тяни вперёд</span>
                <motion.span
                  className="inline-flex items-center text-primary"
                  animate={{ x: [0, 6, 0] }}
                  transition={{
                    duration: 1.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowRightIcon className="size-3.5" />
                </motion.span>
              </motion.div>
            </div>

            <div
              ref={trackRef}
              className="relative h-12 touch-none select-none overflow-hidden rounded-xl border border-border shadow-inner"
              style={{ background: SPECTRUM }}
              onPointerDown={(e) => {
                dragging.current = true
                e.currentTarget.setPointerCapture?.(e.pointerId)
                applyHue(hueFromClientX(e.clientX))
              }}
              role="slider"
              aria-valuemin={0}
              aria-valuemax={360}
              aria-valuenow={Math.round(hue)}
              aria-label="Выбор оттенка — тяните маркер"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                  e.preventDefault()
                  applyHue(hue + 4)
                }
                if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                  e.preventDefault()
                  applyHue(hue - 4)
                }
              }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2 rounded-lg border-2 border-white shadow-md ring-1 ring-black/10 transition-[left] duration-75"
                style={{
                  width: THUMB,
                  height: THUMB,
                  left: `calc((100% - ${THUMB}px) * ${hue / 360})`,
                  background: color,
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Диапазон: {personality.name} · HSL {Math.round(hue)}°
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={personality.id + "-card"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="flex flex-col gap-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="size-10 shrink-0 rounded-xl border border-border shadow-sm"
                  style={{ background: color }}
                />
                <div>
                  <p className="text-sm text-muted-foreground">Ваш диапазон</p>
                  <p className="font-heading text-lg font-semibold">
                    {personality.name}
                  </p>
                </div>
              </div>

              <p className="leading-relaxed text-foreground/90">
                {personality.text}
              </p>

              <ul className="flex flex-wrap gap-2">
                {personality.traits.map((trait) => (
                  <li
                    key={trait}
                    className={cn(
                      "rounded-lg border border-border bg-muted/60 px-3 py-1 text-sm text-foreground"
                    )}
                  >
                    {trait}
                  </li>
                ))}
              </ul>

              <div className="rounded-xl bg-muted/50 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Для стен: </span>
                {personality.wallTip}
              </div>
            </motion.div>
          </AnimatePresence>

          <LeadButton
            className="w-full sm:w-auto"
            opts={{ service: "pokraska", source: "color-personality" }}
          >
            Хочу этот тон на стенах
          </LeadButton>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Интерпретации основаны на популярных описаниях (в т.ч. ассоциациях
            теста Люшера и материалах Psychologies). Научно любимый цвет не
            доказывает характер — относитесь как к лёгкому тесту перед выбором
            краски.
          </p>
        </div>
      </div>
    </section>
  )
}

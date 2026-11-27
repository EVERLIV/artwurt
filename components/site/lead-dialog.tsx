"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { site } from "@/lib/site"
import { submitLead } from "@/lib/submit-lead"
import { cn } from "@/lib/utils"

export type LeadDialogOptions = {
  service?: string
  want?: string
  source?: string
}

type LeadDialogContextValue = {
  openLead: (opts?: LeadDialogOptions) => void
}

const LeadDialogContext = createContext<LeadDialogContextValue | null>(null)

export function useLeadDialog() {
  const ctx = useContext(LeadDialogContext)
  if (!ctx) {
    throw new Error("useLeadDialog must be used within LeadDialogProvider")
  }
  return ctx
}

const SERVICE_OPTIONS = [
  { id: "pokraska", label: "покраска" },
  { id: "otdelka", label: "техническая отделка" },
  { id: "hudozhestvennaya", label: "художественная" },
  { id: "consult", label: "консультация / замер" },
] as const

export function LeadDialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [opts, setOpts] = useState<LeadDialogOptions>({})

  const openLead = useCallback((next?: LeadDialogOptions) => {
    setOpts(next ?? {})
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openLead }), [openLead])

  return (
    <LeadDialogContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-h-[min(90svh,640px)] w-full max-w-md gap-0 overflow-hidden rounded-none border-0 bg-background p-0 ring-0 sm:max-w-md"
          showCloseButton
        >
          <div className="px-5 pt-5 pb-3">
            <DialogHeader className="gap-0.5">
              <DialogTitle className="font-heading text-2xl font-semibold tracking-tight">
                заявка<span className="text-primary">.</span>
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Замер бесплатный. Перезвоним и уточним детали.
              </DialogDescription>
            </DialogHeader>
          </div>
          <LeadMenuForm
            key={`${opts.service ?? ""}-${opts.want ?? ""}-${open}`}
            defaults={opts}
            onDone={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </LeadDialogContext.Provider>
  )
}

function LeadMenuForm({
  defaults,
  onDone,
}: {
  defaults: LeadDialogOptions
  onDone: () => void
}) {
  const initialService =
    defaults.service &&
    SERVICE_OPTIONS.some((s) => s.id === defaults.service)
      ? defaults.service
      : defaults.want
        ? inferServiceFromWant(defaults.want)
        : ""

  const [pending, setPending] = useState(false)
  const [agree, setAgree] = useState(false)
  const [service, setService] = useState(initialService)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const phone = String(data.get("phone") || "").trim()

    if (!name || !phone) {
      toast.error("Укажите имя и телефон")
      return
    }
    if (!service) {
      toast.error("Выберите услугу")
      return
    }
    if (!agree) {
      toast.error("Нужно согласие на обработку персональных данных")
      return
    }

    setPending(true)
    try {
      await submitLead({
        name,
        phone,
        service,
        want: String(data.get("want") || "").trim() || undefined,
        source: String(data.get("source") || "popup").trim() || "popup",
        agree: true,
      })
      form.reset()
      setAgree(false)
      setService(initialService)
      onDone()
      toast.success("Заявка принята — перезвоним в ближайшее время")
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Не удалось отправить заявку"
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 px-5 pb-5">
      <input type="hidden" name="source" value={defaults.source ?? "popup"} />
      <input type="hidden" name="want" value={defaults.want ?? ""} />
      <input type="hidden" name="service" value={service} />

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="font-heading text-base font-semibold tracking-tight">
            имя<span className="text-primary">.</span>
          </label>
          <Input
            name="name"
            placeholder="Как к вам обращаться"
            autoComplete="name"
            required
            className="mt-1 h-9 rounded-none border-0 border-b border-border bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0"
          />
        </div>
        <div>
          <label className="font-heading text-base font-semibold tracking-tight">
            телефон<span className="text-primary">.</span>
          </label>
          <Input
            name="phone"
            type="tel"
            placeholder="+7 (___) ___-__-__"
            autoComplete="tel"
            required
            className="mt-1 h-9 rounded-none border-0 border-b border-border bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0"
          />
        </div>
      </div>

      <div>
        <p className="font-heading text-base font-semibold tracking-tight">
          услуга<span className="text-primary">.</span>
          {!service ? (
            <span className="ml-2 font-sans text-xs font-normal text-muted-foreground">
              выберите
            </span>
          ) : null}
        </p>
        <div className="mt-1.5 flex flex-col border-t border-border">
          {SERVICE_OPTIONS.map((item) => {
            const active = service === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setService(item.id)}
                aria-pressed={active}
                className={cn(
                  "border-b border-border py-2 text-left font-heading text-lg font-semibold tracking-tight transition-colors",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="inline-flex items-baseline">
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "inline-flex tracking-normal",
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
                            : "opacity-0"
                        )}
                        style={{ animationDelay: `${i * 0.12}s` }}
                      >
                        .
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
        {defaults.want ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Решение:{" "}
            <span className="text-foreground">{defaults.want}</span>
          </p>
        ) : null}
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-snug text-muted-foreground">
        <Checkbox
          checked={agree}
          onCheckedChange={(v) => setAgree(v === true)}
          className="mt-0.5"
        />
        <span>
          Согласен на{" "}
          <Link
            href="/politika-konfidencialnosti"
            className="text-foreground underline-offset-4 hover:underline"
          >
            обработку персональных данных
          </Link>
          . Цены{" "}
          <Link
            href="/publichnaya-oferta"
            className="text-foreground underline-offset-4 hover:underline"
          >
            не публичная оферта
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-col gap-2">
        <Button type="submit" size="lg" disabled={pending} className="w-full">
          {pending ? "Отправляем…" : "Получить смету"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Замер бесплатный.{" "}
          <span className="whitespace-nowrap">
            Или сразу звоните:{" "}
            <a
              href={site.phoneHref}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {site.phone}
            </a>
          </span>
        </p>
      </div>
    </form>
  )
}

function inferServiceFromWant(want: string) {
  if (want.startsWith("pokraska")) return "pokraska"
  if (want.startsWith("otdelka")) return "otdelka"
  if (want.startsWith("art")) return "hudozhestvennaya"
  return "consult"
}

/** Button that opens the lead popup */
export function LeadButton({
  children,
  className,
  size = "default",
  variant = "default",
  opts,
  onClick,
  ...rest
}: {
  children: ReactNode
  className?: string
  size?: "default" | "sm" | "lg" | "icon"
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive" | "link"
  opts?: LeadDialogOptions
} & Omit<React.ComponentProps<typeof Button>, "render" | "nativeButton">) {
  const { openLead } = useLeadDialog()
  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={className}
      onClick={(e) => {
        onClick?.(e)
        openLead(opts)
      }}
      {...rest}
    >
      {children}
    </Button>
  )
}

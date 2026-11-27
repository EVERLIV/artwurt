"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/lib/site"
import { submitLead } from "@/lib/submit-lead"

type LeadFormProps = {
  compact?: boolean
  source?: string
  defaultMessage?: string
}

export function LeadForm({
  compact = false,
  source = "сайт",
  defaultMessage = "",
}: LeadFormProps) {
  const [pending, setPending] = useState(false)
  const [agree, setAgree] = useState(false)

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
    if (!agree) {
      toast.error("Нужно согласие на обработку персональных данных")
      return
    }

    setPending(true)
    try {
      await submitLead({
        name,
        phone,
        message: String(data.get("message") || "").trim() || undefined,
        source,
        agree: true,
      })
      form.reset()
      setAgree(false)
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
    <form onSubmit={onSubmit} className="w-full">
      <input type="hidden" name="source" value={source} />
      <FieldGroup>
        <div
          className={
            compact ? "grid gap-4 sm:grid-cols-2" : "flex flex-col gap-4"
          }
        >
          <Field>
            <FieldLabel htmlFor="lead-name">Имя</FieldLabel>
            <Input
              id="lead-name"
              name="name"
              placeholder="Как к вам обращаться"
              autoComplete="name"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="lead-phone">Телефон</FieldLabel>
            <Input
              id="lead-phone"
              name="phone"
              type="tel"
              placeholder="+7 (___) ___-__-__"
              autoComplete="tel"
              required
            />
          </Field>
        </div>
        {!compact && (
          <Field>
            <FieldLabel htmlFor="lead-message">Задача</FieldLabel>
            <Textarea
              id="lead-message"
              name="message"
              placeholder="Комната, квартира, площадь, покраска или подготовка…"
              rows={3}
              defaultValue={defaultMessage}
            />
          </Field>
        )}
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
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
            </Link>{" "}
            для связи по заявке. Цены на сайте{" "}
            <Link
              href="/publichnaya-oferta"
              className="text-foreground underline-offset-4 hover:underline"
            >
              не являются публичной офертой
            </Link>
            .
          </span>
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" size="lg" disabled={pending} className="min-w-40">
            {pending ? "Отправляем…" : "Получить смету"}
          </Button>
          <FieldDescription>
            Замер бесплатный. Или сразу звоните:{" "}
            <a
              href={site.phoneHref}
              className="whitespace-nowrap text-foreground underline-offset-4 hover:underline"
            >
              {site.phone}
            </a>
          </FieldDescription>
        </div>
      </FieldGroup>
    </form>
  )
}

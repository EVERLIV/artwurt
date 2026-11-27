"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpenIcon, MessagesSquareIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { FadeIn } from "@/components/site/fade-in"
import { site } from "@/lib/site"

export function ContactSupportSection() {
  const [pending, setPending] = useState(false)
  const [agree, setAgree] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!agree) {
      toast.error("Нужно согласие на обработку данных")
      return
    }
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const contact = String(data.get("contact") || "").trim()
    if (!name || !contact) {
      toast.error("Укажите имя и телефон или e-mail")
      return
    }
    setPending(true)
    await new Promise((r) => setTimeout(r, 700))
    setPending(false)
    form.reset()
    setAgree(false)
    toast.success("Сообщение отправлено — ответим в рабочее время")
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <FadeIn>
        <div className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-8 bg-muted/40 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Связь
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Всегда на связи. {site.workHours.split(" ")[0]}
              </h2>
              <p className="max-w-md text-muted-foreground leading-relaxed">
                Напишите — ответим по смете, срокам и выезду мастера в Ярославле
                и области. Или сразу позвоните.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                className="bg-card"
                render={<Link href="/faq" />}
                nativeButton={false}
              >
                <BookOpenIcon data-icon="inline-start" />
                База ответов
              </Button>
              <Button
                variant="outline"
                className="bg-card"
                render={<a href={site.social.whatsapp} target="_blank" rel="noreferrer" />}
                nativeButton={false}
              >
                <MessagesSquareIcon data-icon="inline-start" />
                WhatsApp
              </Button>
            </div>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="support-name">Имя</FieldLabel>
                <Input
                  id="support-name"
                  name="name"
                  placeholder="Как к вам обращаться"
                  autoComplete="name"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="support-contact">Телефон или e-mail</FieldLabel>
                <Input
                  id="support-contact"
                  name="contact"
                  placeholder="+7… или mail@example.com"
                  required
                />
              </Field>
            </FieldGroup>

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
                для связи по заявке
              </span>
            </label>

            <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
              {pending ? "Отправляем…" : "Отправить"}
            </Button>
          </form>
        </div>
      </FadeIn>
    </section>
  )
}

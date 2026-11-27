import type { Metadata } from "next"
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from "lucide-react"
import { PageHero } from "@/components/site/page-hero"
import { LeadForm } from "@/components/site/lead-form"
import { FadeIn } from "@/components/site/fade-in"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"
import { serviceSolutions } from "@/lib/solutions"

export const metadata: Metadata = pageMetadata({
  title: "Контакты — замер и смета в Ярославле",
  description: "Свяжитесь с artwurt.: бесплатный замер покраски и отделки в Ярославле. Телефон, мессенджеры, форма заявки.",
  path: "/kontakty",
})

type ContactsPageProps = {
  searchParams: Promise<{ want?: string; from?: string }>
}

export default async function ContactsPage({ searchParams }: ContactsPageProps) {
  const sp = await searchParams
  const wantId = sp.want
  const from = sp.from

  let defaultMessage = ""
  let source = "kontakty"

  if (wantId) {
    const match = serviceSolutions
      .flatMap((s) => s.variants.map((v) => ({ ...v, service: s.serviceSlug })))
      .find((v) => v.id === wantId)

    if (match) {
      defaultMessage = `Хочу решение «${match.title}» (${match.id}). ${match.description}`
      source = `want:${match.id}`
    } else {
      defaultMessage = `Интересует вариант отделки: ${wantId}`
      source = `want:${wantId}`
    }
  } else if (from) {
    source = from
  }

  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title={
          wantId
            ? "Заявка на выбранное решение"
            : "Оставьте заявку на бесплатный замер"
        }
        description={
          wantId
            ? "Мы уже указали выбранный вариант в заявке — осталось имя и телефон. Перезвоним и уточним детали."
            : "Перезвоним, уточним задачу и договоримся о выезде. Замер и смета бесплатные — вы ничем не обязаны."
        }
        actions={false}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-semibold">Заявка</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Мы не передаём ваши контакты третьим лицам.
              </p>
              <div className="mt-6">
                <LeadForm source={source} defaultMessage={defaultMessage} />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-2xl font-semibold">
                Как связаться
              </h2>
              <ul className="flex flex-col gap-5">
                {[
                  {
                    icon: PhoneIcon,
                    label: "Телефон",
                    value: site.phone,
                    href: site.phoneHref,
                  },
                  {
                    icon: MailIcon,
                    label: "Email",
                    value: site.email,
                    href: `mailto:${site.email}`,
                  },
                  {
                    icon: MapPinIcon,
                    label: "География",
                    value: site.address,
                  },
                  {
                    icon: ClockIcon,
                    label: "Режим",
                    value: site.workHours,
                  },
                ].map((item) => (
                  <li key={item.label} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-medium hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={site.social.whatsapp}
                  className="rounded-lg border border-border px-4 py-2 text-sm hover:border-primary/40"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <a
                  href={site.social.telegram}
                  className="rounded-lg border border-border px-4 py-2 text-sm hover:border-primary/40"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Telegram
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

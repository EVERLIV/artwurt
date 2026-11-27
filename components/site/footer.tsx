import Link from "next/link"
import { BrandMark, BrandWordmark } from "@/components/site/brand-mark"
import { site, nav } from "@/lib/site"
import { services } from "@/lib/content"
import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1 flex flex-col gap-3">
          <Link href="/" className="flex items-center gap-2">
            <BrandMark size={30} className="size-[30px]" />
            <BrandWordmark />
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Покраска помещений, техническая и художественная отделка в Ярославле.
            Опыт мастеров — {site.experienceYears} лет, гарантия{" "}
            {site.guaranteeMonths} месяца.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Разделы</p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/etapy" className="hover:text-foreground">
                Этапы работы
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-foreground">
                Вопросы и ответы
              </Link>
            </li>
            <li>
              <Link href="/statyi" className="hover:text-foreground">
                Статьи
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Услуги</p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="hover:text-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/pokraska-sten-v-yaroslavle" className="hover:text-foreground">
                Покраска стен в Ярославле
              </Link>
            </li>
            <li>
              <Link href="/otdelka-v-yaroslavle" className="hover:text-foreground">
                Отделка в Ярославле
              </Link>
            </li>
            <li>
              <Link href="/malyarnye-raboty-yaroslavl" className="hover:text-foreground">
                Малярные работы
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Контакты</p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              <a href={site.phoneHref} className="hover:text-foreground">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-foreground">
                {site.email}
              </a>
            </li>
            <li>{site.address}</li>
            <li>{site.workHours}</li>
          </ul>
        </div>
      </div>
      <Separator />
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted-foreground sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name} · {site.legalName}
          </p>
          <p>
            Цены на сайте носят справочный характер и{" "}
            <Link
              href="/publichnaya-oferta"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              не являются публичной офертой
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <Link
            href="/politika-konfidencialnosti"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Политика конфиденциальности
          </Link>
          <Link
            href="/publichnaya-oferta"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Публичная оферта
          </Link>
        </div>
      </div>
    </footer>
  )
}

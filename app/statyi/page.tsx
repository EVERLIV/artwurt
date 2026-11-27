import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { EyeIcon, StarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PageHero } from "@/components/site/page-hero"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { articlesList } from "@/lib/articles"
import { site } from "@/lib/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Статьи о покраске и отделке",
  description: "Практические материалы artwurt.: выбор краски, подготовка стен, акцентные стены — с примерами работ в Ярославле.",
  path: "/statyi",
})

export default function ArticlesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Блог"
        title="Полезные статьи о покраске"
        description="Короткие разборы материалов, подготовки и цвета — без воды, с фото с объектов."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articlesList.map((article, i) => (
            <FadeIn key={article.id} delay={i * 0.05}>
              <Link
                href={article.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-primary/35"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={article.cover}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <StarIcon className="size-3.5 fill-primary text-primary" />
                      {article.rating}.0
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight text-balance group-hover:text-primary">
                    {article.title}
                  </h2>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {article.summary}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <EyeIcon className="size-3.5" />
                      {article.views}
                    </span>
                    <span className="ml-auto">{article.date}</span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <CtaBand source="statyi" />
    </>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ClockIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CtaBand } from "@/components/site/cta-band"
import { FadeIn } from "@/components/site/fade-in"
import { articlesFull, getArticle } from "@/lib/articles"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articlesFull.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/statyi/${article.slug}`,
    type: "article",
    image: article.cover ?? undefined,
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <FadeIn>
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 -ml-2"
            render={<Link href="/statyi" />}
            nativeButton={false}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Все статьи
          </Button>

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary">{article.category}</Badge>
            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
              <ClockIcon className="size-3.5" />
              {article.readingMinutes} мин
            </span>
            <span className="text-sm text-muted-foreground">{article.date}</span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {article.summary}
          </p>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={article.cover}
              alt={article.coverAlt}
              fill
              unoptimized
              priority
              className="object-cover"
              sizes="(max-width:768px) 100vw, 768px"
            />
          </div>
        </FadeIn>

        <div className="mt-10 flex flex-col gap-6">
          {article.blocks.map((block, i) => {
            if (block.type === "p") {
              return (
                <p
                  key={i}
                  className="text-base leading-relaxed text-foreground/90 sm:text-lg"
                >
                  {block.text}
                </p>
              )
            }
            if (block.type === "h2") {
              return (
                <h2
                  key={i}
                  className="mt-2 font-heading text-2xl font-semibold tracking-tight"
                >
                  {block.text}
                </h2>
              )
            }
            if (block.type === "ul") {
              return (
                <ul key={i} className="flex flex-col gap-2 pl-1">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-base leading-relaxed text-foreground/90"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )
            }
            return (
              <figure key={i} className="my-2 flex flex-col gap-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 768px"
                  />
                </div>
                {block.caption ? (
                  <figcaption className="text-sm text-muted-foreground">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            )
          })}
        </div>
      </article>

      <CtaBand
        source={`statya-${article.slug}`}
        title="Нужна покраска под ключ?"
        description="Приедем на замер, подскажем по краске и подготовке, зафиксируем смету в договоре."
      />
    </>
  )
}

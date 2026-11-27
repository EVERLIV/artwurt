import Link from "next/link"
import Image from "next/image"
import { EyeIcon, StarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/site/fade-in"
import { articlesList } from "@/lib/articles"

export function ArticlesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <FadeIn>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Полезное
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Полезные статьи
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Разборы краски, подготовки и акцентных стен — с фото с наших
            объектов в Ярославле.
          </p>
        </div>
      </FadeIn>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {articlesList.map((article, i) => (
          <FadeIn key={article.id} delay={i * 0.06}>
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
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="secondary">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <StarIcon className="size-3.5 fill-primary text-primary" />
                    {article.rating}.0
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-balance group-hover:text-primary">
                  {article.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {article.summary}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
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

      <div className="mt-8 flex justify-center">
        <Button
          variant="outline"
          render={<Link href="/statyi" />}
          nativeButton={false}
        >
          Все статьи
        </Button>
      </div>
    </section>
  )
}

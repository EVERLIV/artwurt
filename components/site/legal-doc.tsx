import type { ReactNode } from "react"
import { PageHero } from "@/components/site/page-hero"
import { FadeIn } from "@/components/site/fade-in"

export function LegalDoc({
  eyebrow,
  title,
  description,
  updated,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  updated: string
  children: ReactNode
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={false}
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <FadeIn>
          <p className="mb-8 text-sm text-muted-foreground">
            Дата публикации / последнего обновления: {updated}
          </p>
          <article className="flex flex-col gap-8 text-sm leading-relaxed text-muted-foreground [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:font-heading [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:flex [&_ol]:flex-col [&_ol]:gap-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_strong]:text-foreground">
            {children}
          </article>
        </FadeIn>
      </section>
    </>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SeoLandingView } from "@/components/site/seo-landing"
import {
  getAllSeoSlugs,
  getSeoLanding,
} from "@/lib/seo-landings"
import { pageMetadata } from "@/lib/seo"

type PageProps = {
  params: Promise<{ seoSlug: string }>
}

export function generateStaticParams() {
  return getAllSeoSlugs().map((seoSlug) => ({ seoSlug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { seoSlug } = await params
  const page = getSeoLanding(seoSlug)
  if (!page) return {}

  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    keywords: page.keywords,
    absoluteTitle: true,
    type: "article",
  })
}

export default async function SeoSlugPage({ params }: PageProps) {
  const { seoSlug } = await params
  const page = getSeoLanding(seoSlug)
  if (!page) notFound()
  return <SeoLandingView page={page} />
}

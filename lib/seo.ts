import type { Metadata } from "next"
import { site } from "@/lib/site"

export const defaultOgImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name} — покраска и отделка в Ярославле`,
} as const

type PageMetaInput = {
  title: string
  description: string
  path?: string
  keywords?: readonly string[] | string[]
  absoluteTitle?: boolean
  type?: "website" | "article"
  image?: string
}

/** Единый конструктор метаданных: title, description, canonical, OG/Twitter */
export function pageMetadata({
  title,
  description,
  path = "/",
  keywords,
  absoluteTitle = false,
  type = "website",
  image,
}: PageMetaInput): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`
  const ogImages = [
    image
      ? { url: image, width: 1200, height: 630, alt: title }
      : defaultOgImage,
  ]

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: site.locale,
      url,
      siteName: site.name,
      title,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? "/opengraph-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  }
}

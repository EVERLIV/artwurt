import type { MetadataRoute } from "next"
import { articlesFull } from "@/lib/articles"
import { site } from "@/lib/site"
import { getAllSeoSlugs } from "@/lib/seo-landings"

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>

function entry(
  path: string,
  priority: number,
  changeFrequency: Freq = "monthly"
): MetadataRoute.Sitemap[number] {
  return {
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const home = entry("", 1, "weekly")

  const services = [
    entry("/uslugi", 0.95, "weekly"),
    entry("/uslugi/pokraska", 0.95, "weekly"),
    entry("/uslugi/otdelka", 0.95, "weekly"),
    entry("/uslugi/hudozhestvennaya", 0.95, "weekly"),
  ]

  const commercial = [
    entry("/ceny", 0.9, "weekly"),
    entry("/raboty", 0.85, "weekly"),
    entry("/kontakty", 0.9, "weekly"),
    entry("/o-nas", 0.75),
    entry("/garantiya", 0.7),
    entry("/etapy", 0.7),
    entry("/faq", 0.7),
    entry("/statyi", 0.8, "weekly"),
  ]

  const legal = [
    entry("/politika-konfidencialnosti", 0.2, "yearly"),
    entry("/publichnaya-oferta", 0.2, "yearly"),
  ]

  const articles = articlesFull.map((a) =>
    entry(`/statyi/${a.slug}`, 0.75, "monthly")
  )

  const seo = getAllSeoSlugs().map((slug) => {
    const isDistrict =
      slug.includes("dzerzhinskiy") ||
      slug.includes("kirovskiy") ||
      slug.includes("leninskiy") ||
      slug.includes("zavolzhskiy") ||
      slug.includes("frunzenskiy") ||
      slug.includes("krasnoperekopskiy") ||
      slug.includes("rayon")

    return entry(`/${slug}`, isDistrict ? 0.85 : 0.95, "monthly")
  })

  return [home, ...services, ...commercial, ...articles, ...seo, ...legal]
}

import { site } from "@/lib/site"

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    image: [`${site.url}${site.ogImage}`, `${site.url}${site.logo}`],
    logo: `${site.url}${site.logo}`,
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    areaServed: [
      { "@type": "City", name: "Ярославль" },
      { "@type": "AdministrativeArea", name: "Ярославская область" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ярославль",
      addressRegion: "Ярославская область",
      addressCountry: "RU",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
    priceRange: "₽₽",
    sameAs: [site.social.telegram, site.social.whatsapp],
    knowsAbout: [
      "Покраска помещений",
      "Покраска стен",
      "Шпаклёвка",
      "Художественная покраска",
      "Финишная отделка",
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

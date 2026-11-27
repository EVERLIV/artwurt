import type { Metadata } from "next"
import { Manrope, Unbounded } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { LeadDialogProvider } from "@/components/site/lead-dialog"
import { LocalBusinessJsonLd } from "@/components/site/json-ld"
import { keywords, site } from "@/lib/site"
import { cn } from "@/lib/utils"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
})

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — покраска помещений в Ярославле`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [...keywords],
  authors: [{ name: site.legalName }, { name: site.name }],
  creator: site.name,
  publisher: site.legalName,
  category: "home improvement",
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — покраска и отделка в Ярославле`,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — покраска и отделка в Ярославле`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — покраска помещений в Ярославле`,
    description: site.description,
    images: [site.ogImage],
  },
  alternates: {
    canonical: site.url,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        manrope.variable,
        unbounded.variable,
        "font-sans"
      )}
    >
      <body className="min-h-svh flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LeadDialogProvider>
            <LocalBusinessJsonLd />
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <Toaster richColors position="top-center" />
          </LeadDialogProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

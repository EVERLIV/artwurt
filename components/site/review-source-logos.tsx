import Image from "next/image"
import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  size?: number
}

export function YandexLogo({ className, size = 20 }: LogoProps) {
  return (
    <Image
      src="/brands/yandex.png"
      alt="Яндекс"
      width={size}
      height={size}
      unoptimized
      className={cn("object-contain", className)}
    />
  )
}

export function TwoGisLogo({ className, size = 20 }: LogoProps) {
  // app icon only (wordmark text is rendered separately in UI)
  return (
    <Image
      src="/brands/2gis.png"
      alt=""
      width={size}
      height={size}
      unoptimized
      className={cn("object-contain", className)}
      aria-hidden
    />
  )
}

export function AvitoLogo({ className, size = 22 }: LogoProps) {
  // icon mark ~1:1 after crop
  return (
    <Image
      src="/brands/avito.png"
      alt="Авито"
      width={size}
      height={size}
      unoptimized
      className={cn("object-contain", className)}
    />
  )
}

export function ReviewSourceLogo({
  source,
  className,
  size = 20,
}: {
  source: string
  className?: string
  size?: number
}) {
  if (source === "Яндекс" || source === "yandex") {
    return <YandexLogo className={className} size={size} />
  }
  if (source === "2ГИС" || source === "2gis") {
    return <TwoGisLogo className={className} size={size} />
  }
  if (source === "Авито" || source === "avito") {
    return <AvitoLogo className={className} size={size} />
  }
  return null
}

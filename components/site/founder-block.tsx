import Image from "next/image"
import { FadeIn } from "@/components/site/fade-in"
import { site } from "@/lib/site"

export function FounderBlock() {
  return (
    <section className="border-y border-border bg-muted/30">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <FadeIn>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            {/* Letters stay; no card fill — blends with page background */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 opacity-[0.16]"
            >
              <p className="absolute -left-2 top-6 rotate-[-12deg] font-heading text-[3.5rem] font-semibold leading-none tracking-tight text-foreground lowercase sm:text-[4.5rem]">
                art
              </p>
              <p className="absolute right-0 top-28 rotate-[8deg] font-heading text-5xl font-semibold tracking-tight text-foreground lowercase sm:text-6xl">
                wurt
                <span className="text-primary">.</span>
              </p>
              <p className="absolute bottom-36 left-4 rotate-[-6deg] font-heading text-4xl font-semibold lowercase text-foreground">
                paint
              </p>
              <span className="absolute right-6 top-10 size-16 rounded-xl border-2 border-dashed border-foreground/35" />
              <span className="absolute left-8 top-40 size-8 rounded-md bg-primary/25" />
            </div>

            <Image
              src="/owner-illust-v7.png"
              alt={`Основатель ${site.name} — иллюстрация`}
              width={800}
              height={1000}
              unoptimized
              className="relative z-10 h-full w-full object-contain object-bottom"
              priority={false}
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="flex flex-col gap-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Основатель и идеолог
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Алексей Кузнецов
            </h2>
            <p className="font-heading text-lg text-muted-foreground">
              От уличных стен до квартир, залов и отелей
            </p>
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                Алексей начинал с граффити и росписи. В Ярославле и области он
                красил детские комнаты, бары и рестораны, кинотеатры и боулинги,
                выставки и галереи. В портфеле есть офисы, жилые проекты и
                гостиницы, в том числе работы для Park Hotel на Байкале.
              </p>
              <p>
                Для него квартира или зал это полотно: свет, цвет, ритм плоскостей.
                Команда artwurt. доводит идею до ровной отделки. Клиент получает
                стену, которая держит пространство.
              </p>
            </div>

            <blockquote className="relative mt-2 rounded-2xl border border-border bg-card px-5 py-5 sm:px-6">
              <p className="font-heading text-lg font-medium tracking-tight text-foreground text-balance sm:text-xl">
                «Каждая квартира для нас полотно. Цвет и плоскость должны жить в
                комнате.»
              </p>
              <footer className="mt-3 text-sm text-muted-foreground">
                Алексей Кузнецов, основатель artwurt.
              </footer>
            </blockquote>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState, ViewTransition, type ComponentProps, type ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { getDictionary, type Locale } from "@/lib/i18n"

type City = {
  name: Record<Locale, string>
  img?: string
  /** Page dédiée dans chaque langue ; sans page, la carte n'est pas cliquable */
  href: Partial<Record<Locale, string>>
}

const CITIES: City[] = [
  { name: { fr: "Avignon", en: "Avignon" }, img: "/images/avignon.webp", href: { fr: "/vtc-avignon", en: "/en/private-driver-avignon" } },
  {
    name: { fr: "Aéroport Marseille Provence", en: "Marseille Provence Airport" },
    img: "/images/aeroport.webp",
    href: { fr: "/transfert-aeroport-marseille", en: "/en/marseille-airport-transfer" },
  },
  { name: { fr: "Marseille", en: "Marseille" }, img: "/images/marseille.webp", href: { fr: "/vtc-marseille", en: "/en/private-driver-marseille" } },
  { name: { fr: "Aix-en-Provence", en: "Aix-en-Provence" }, img: "/images/aix.webp", href: { fr: "/vtc-aix-en-provence", en: "/en/private-driver-aix-en-provence" } },
  { name: { fr: "Montpellier", en: "Montpellier" }, img: "/images/montpellier.webp", href: { fr: "/vtc-montpellier", en: "/en/private-driver-montpellier" } },
  { name: { fr: "Nîmes", en: "Nîmes" }, img: "/images/nimes.webp", href: { fr: "/vtc-nimes", en: "/en/private-driver-nimes" } },
]

// Pages sans photo dans le carrousel, liées en dessous
const MORE: City[] = [
  { name: { fr: "Gare TGV d’Avignon", en: "Avignon TGV station" }, href: { fr: "/vtc-gare-tgv-avignon", en: "/en/avignon-tgv-station-transfer" } },
  { name: { fr: "Arles", en: "Arles" }, href: { fr: "/vtc-arles", en: "/en/private-driver-arles" } },
  // Pages en français seulement : masquées automatiquement sur la version anglaise
  { name: { fr: "Orange", en: "Orange" }, href: { fr: "/vtc-orange" } },
  { name: { fr: "Carpentras", en: "Carpentras" }, href: { fr: "/vtc-carpentras" } },
  { name: { fr: "Cavaillon", en: "Cavaillon" }, href: { fr: "/vtc-cavaillon" } },
  { name: { fr: "L’Isle-sur-la-Sorgue", en: "L’Isle-sur-la-Sorgue" }, href: { fr: "/vtc-l-isle-sur-la-sorgue" } },
  { name: { fr: "Luberon", en: "Luberon" }, href: { fr: "/vtc-apt-luberon" } },
  { name: { fr: "Saint-Rémy-de-Provence", en: "Saint-Rémy-de-Provence" }, href: { fr: "/vtc-saint-remy-de-provence" } },
]

const IMAGE_ALT: Record<Locale, (city: string) => string> = {
  fr: (city) => `Trajet VTC vers ${city}`,
  en: (city) => `Private driver to ${city}`,
}

function CityCard({ href, ...props }: { href?: string } & ComponentProps<"div">) {
  if (href) return <Link href={href} {...(props as Omit<ComponentProps<typeof Link>, "href">)} />
  return <div tabIndex={0} {...props} />
}

/** Nom partagé avec l'image de fond de la page ville : la photo s'y transforme au clic */
function photoName(href?: string) {
  return href ? `dest-${href.split("/").pop()}` : undefined
}

/**
 * Photo d'une carte. Seule la version affichée (ordinateur ou mobile) reçoit le nom de transition :
 * deux éléments visibles avec le même nom annuleraient l'animation.
 */
function CardPhoto({ name, children }: { name?: string; children: ReactNode }) {
  const box = <div className="absolute inset-0">{children}</div>
  if (!name) return box
  return (
    <ViewTransition name={name} share="dest-photo" default="none">
      {box}
    </ViewTransition>
  )
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  return isDesktop
}

export function Destinations({ locale = "fr" }: { locale?: Locale }) {
  const t = getDictionary(locale).destinations
  const [active, setActive] = useState(0)
  const isDesktop = useIsDesktop()
  const more = MORE.filter((city) => city.href[locale])

  return (
    <section id="destinations" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">
            {t.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            {t.text}
          </p>
        </div>

        {/* Desktop expanding accordion */}
        <div className="reveal-stagger mt-14 hidden gap-3 lg:flex lg:h-[26rem]">
          {CITIES.map((city, i) => (
            <CityCard
              key={city.name.fr}
              href={city.href[locale]}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={`${t.linkPrefix} ${city.name[locale]}`}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-border transition-all duration-500 ease-out",
                active === i ? "flex-[5]" : "flex-[1]",
              )}
            >
              <CardPhoto name={isDesktop === true ? photoName(city.href[locale]) : undefined}>
                <Image
                  src={city.img || "/placeholder.svg"}
                  alt={IMAGE_ALT[locale](city.name[locale])}
                  fill
                  sizes="(max-width: 1024px) 0px, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </CardPhoto>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 p-5 text-left font-display font-bold text-foreground transition-all duration-300",
                  active === i
                    ? "text-2xl [writing-mode:horizontal-tb]"
                    : "text-sm [writing-mode:vertical-rl] rotate-180",
                )}
              >
                {city.name[locale]}
              </span>
            </CityCard>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="reveal-stagger mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:hidden">
          {CITIES.map((city) => (
            <CityCard
              key={city.name.fr}
              href={city.href[locale]}
              className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border"
            >
              <CardPhoto name={isDesktop === false ? photoName(city.href[locale]) : undefined}>
                <Image
                  src={city.img || "/placeholder.svg"}
                  alt={IMAGE_ALT[locale](city.name[locale])}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </CardPhoto>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold text-foreground">
                {city.name[locale]}
              </span>
            </CityCard>
          ))}
        </div>

        {more.length > 0 && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {t.also}{" "}
            {more.map((city, i) => (
              <span key={city.name.fr}>
                {i > 0 && " · "}
                <Link
                  href={city.href[locale]!}
                  className="font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
                >
                  {city.name[locale]}
                </Link>
              </span>
            ))}
          </p>
        )}

        {locale === "fr" && (
          <p className="mt-5 text-center">
            <Link
              href="/zones-desservies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {getDictionary(locale).destinationPage.allZones}
              <ArrowRight className="size-4" />
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}

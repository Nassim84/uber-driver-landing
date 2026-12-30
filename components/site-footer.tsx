import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { getDestinations } from "@/lib/destinations"
import { anchorHref, getDictionary, HOME_PATH, type Locale } from "@/lib/i18n"

const CONTACT = [
  { label: "Avignon, 84000", href: null },
  { label: "+33 7 67 60 32 84", href: "tel:+33767603284" },
  { label: "ned.driver84@gmail.com", href: "mailto:ned.driver84@gmail.com" },
  { label: "ndrive.fr", href: "https://ndrive.fr" },
]

// 39 liens sur chaque page n'aideraient personne : le reste passe par /zones-desservies
const FOOTER_FR = [
  "vtc-avignon",
  "vtc-gare-tgv-avignon",
  "transfert-aeroport-avignon",
  "transfert-aeroport-marseille",
  "vtc-orange",
  "vtc-carpentras",
  "vtc-cavaillon",
  "vtc-arles",
  "vtc-nimes",
  "vtc-aix-en-provence",
  "vtc-marseille",
  "vtc-montpellier",
]

export function SiteFooter({ locale = "fr" }: { locale?: Locale }) {
  const dict = getDictionary(locale)
  const t = dict.footer
  const home = HOME_PATH[locale]
  const destinations = getDestinations(locale).filter((d) => locale !== "fr" || FOOTER_FR.includes(d.slug))
  // Les pages légales n'existent qu'en français
  const nav = [
    ...dict.nav.items.map((item) => ({ label: item.label, href: anchorHref(locale, item.anchor) })),
    { label: t.legal, href: "/mentions-legales" },
    { label: t.privacy, href: "/politique-de-confidentialite" },
  ]

  return (
    <footer className="border-t border-border bg-card/60">
      <div
        className={`mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:px-8 ${destinations.length > 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
      >
        <div>
          <Link href={home} className="flex items-center font-display text-2xl font-bold">
            <span className="text-foreground">N-</span>
            <span className="text-primary">drive</span>
          </Link>
          <div className="mt-4 h-1 w-16 rounded-full bg-primary" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{t.tagline}</p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">{t.navTitle}</h3>
          <div className="mt-4 h-1 w-16 rounded-full bg-primary" />
          <ul className="mt-5 grid gap-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                {/* Link (et non <a>) : navigation sans rechargement de la page */}
                <Link href={item.href} className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary">
                  <ChevronRight className="size-3.5 text-primary" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {destinations.length > 0 && (
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide">{t.destinationsTitle}</h3>
            <div className="mt-4 h-1 w-16 rounded-full bg-primary" />
            <ul className="mt-5 grid gap-3 text-sm">
              {destinations.map((d) => (
                <li key={d.slug}>
                  <Link href={d.path} className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary">
                    <ChevronRight className="size-3.5 text-primary" />
                    {d.name}
                  </Link>
                </li>
              ))}
              {locale === "fr" && (
                <li>
                  <Link
                    href="/zones-desservies"
                    className="inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    <ChevronRight className="size-3.5 text-primary" />
                    {dict.destinationPage.allZones}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">{t.contactTitle}</h3>
          <div className="mt-4 h-1 w-16 rounded-full bg-primary" />
          <ul className="mt-5 grid gap-3 text-sm">
            {CONTACT.map((item) => (
              <li key={item.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5 shrink-0 text-primary" />
                {item.href ? (
                  <a href={item.href} className="text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-muted-foreground">{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} N-drive — {t.rights}</p>
          <p>{t.bottom}</p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, Phone, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { anchorHref, getDictionary, HOME_PATH, type Locale } from "@/lib/i18n"

const PHONE = "+33 7 67 60 32 84"
const PHONE_HREF = "tel:+33767603284"

type Props = {
  locale?: Locale
  /** Même page dans l'autre langue ; à défaut, l'accueil de l'autre langue */
  alternateHref?: string
}

export function SiteHeader({ locale = "fr", alternateHref }: Props) {
  const t = getDictionary(locale).nav
  const otherLocale: Locale = locale === "fr" ? "en" : "fr"
  const switchHref = alternateHref ?? HOME_PATH[otherLocale]
  const links = t.items.map((item) => ({ label: item.label, href: anchorHref(locale, item.anchor) }))
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const languageSwitch = (
    <Link
      href={switchHref}
      hrefLang={otherLocale}
      lang={otherLocale}
      aria-label={t.switchLabel}
      className="inline-flex h-10 items-center justify-center rounded-full border border-border px-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
    >
      {t.switchTo}
    </Link>
  )

  return (
    <header
      className={cn(
        // Nom de transition : le menu reste au-dessus pendant les animations entre pages
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 [view-transition-name:site-header]",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-background/80 to-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href={HOME_PATH[locale]} className="group flex items-center font-display text-xl font-bold tracking-tight lg:text-2xl">
          <span className="text-foreground">N-</span>
          <span className="text-primary">drive</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.mainLabel}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {languageSwitch}
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
          >
            <Phone className="size-4" />
            {PHONE}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {languageSwitch}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[28rem]" : "max-h-0 border-t-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label={t.mobileLabel}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PHONE_HREF}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Phone className="size-4" />
            {PHONE}
          </a>
        </nav>
      </div>
    </header>
  )
}

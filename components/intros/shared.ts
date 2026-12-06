import type { Locale } from "@/lib/i18n"

export type IntroProps = { locale?: Locale }

export const TAGLINE: Record<Locale, string> = {
  fr: "Chauffeur privé · Avignon",
  en: "Private driver · Avignon",
}

/** Traînées de phares déterministes (même rendu serveur et client) */
export function makeStreaks(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    top: 4 + ((i * 41) % 92),
    color: ["#19cbd0", "#ffd6a0", "#ff3c46", "#19cbd0", "#7ef6f8"][i % 5],
    duration: 420 + ((i * 67) % 380),
    delay: (i * 37) % 300,
    width: 18 + ((i * 23) % 40),
  }))
}

export const LOGO_WHITE = "M15 46V18h7l20 18V18h7v28h-7L22 28v18z"
export const LOGO_CYAN = "M36 46h13V18H36v7h6v14h-6z"

import { ExternalLink, Star } from "lucide-react"
import { getDictionary, type Locale } from "@/lib/i18n"

const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/tuLDx4Zi5qzQZ5NTA"
const GOOGLE_RATING: Record<Locale, string> = { fr: "5,0", en: "5.0" }
const GOOGLE_REVIEW_COUNT = 36

type Review = { name: string; date: string; text: string; translated?: boolean }

// Avis réels copiés depuis la fiche Google Business Profile « N-drive ».
// En anglais : un avis rédigé en anglais + des traductions signalées comme telles.
const REVIEWS: Record<Locale, Review[]> = {
  fr: [
    {
      name: "Juliette B.",
      date: "Mars 2026",
      text: "Chauffeur très professionnel, ponctuel et très agréable. Véhicule impeccable et conduite vraiment confortable. On se sent en confiance du début à la fin du trajet. Je recommande sans hésiter !",
    },
    {
      name: "Richard B.",
      date: "Mars 2026",
      text: "Deuxième expérience avec la compagnie ndrive et toujours top ! Chauffeur très professionnel souriant et ponctuel, de plus Zakaria a une conduite très souple je recommande",
    },
    {
      name: "Zizou A.",
      date: "Mars 2026",
      text: "Excellent service un grand merci à la compagnie Ndrive je recommande ce chauffeur sur Avignon souriant sympathique et qui connaît parfaitement les routes d’Avignon",
    },
    {
      name: "Mina M.",
      date: "Mai 2026",
      text: "Très bonne expérience, ponctuel avec très bonne conduite. Donne des informations utiles. Nous sommes très contents du service, nous recommandons.",
    },
  ],
  en: [
    {
      name: "Vita V.",
      date: "July 2025",
      text: "Outstanding Service! Zakaria was incredibly professional, polite, and punctual. The car was spotless and comfortable, and the ride was smooth from start to finish.",
    },
    {
      name: "Juliette B.",
      date: "March 2026",
      text: "Very professional, punctual and very pleasant driver. Spotless car and a truly comfortable ride. You feel confident from start to finish. I recommend without hesitation!",
      translated: true,
    },
    {
      name: "Richard B.",
      date: "March 2026",
      text: "Second experience with ndrive and still great! A very professional, smiling and punctual driver, and Zakaria drives very smoothly. I recommend.",
      translated: true,
    },
    {
      name: "Zizou A.",
      date: "March 2026",
      text: "Excellent service, many thanks to Ndrive. I recommend this driver in Avignon: smiling, friendly and he knows the roads of Avignon perfectly.",
      translated: true,
    },
  ],
}

const TRANSLATED_LABEL = "translated from French"

export function Reviews({ locale = "fr" }: { locale?: Locale }) {
  const t = getDictionary(locale).reviews

  return (
    <section id="avis" className="scroll-mt-20 border-y border-border bg-card/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col items-center gap-4 text-center">
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.title}
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {GOOGLE_RATING[locale]}/5 · {GOOGLE_REVIEW_COUNT} {t.googleReviews}
            </span>
          </div>
        </div>

        <div className="reveal-stagger mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS[locale].map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-background p-6"
            >
              <div className="flex gap-0.5" role="img" aria-label={t.starsLabel}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="font-display text-sm font-semibold">{review.name}</p>
                <p className="text-xs text-muted-foreground">
                  {t.reviewSource} · {review.date}
                  {review.translated && ` · ${TRANSLATED_LABEL}`}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="reveal mt-10 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {t.seeAll(GOOGLE_REVIEW_COUNT)}
            <ExternalLink className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

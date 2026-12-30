import { ChevronDown } from "lucide-react"
import { getDictionary, type Locale } from "@/lib/i18n"
import { nbsp } from "@/lib/utils"

type FaqContent = { eyebrow: string; title: string; items: { question: string; answer: string }[] }

/** Sans `content`, affiche la FAQ générale de l'accueil */
export function Faq({ locale = "fr", content }: { locale?: Locale; content?: FaqContent }) {
  const t = content ?? getDictionary(locale).faq

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }

  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center">
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">
            {t.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.title}
          </h2>
        </div>

        <div className="reveal-stagger mt-12 grid gap-3">
          {t.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-border bg-card/40 transition-colors open:border-primary/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display font-semibold [&::-webkit-details-marker]:hidden">
                {nbsp(item.question)}
                <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{nbsp(item.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

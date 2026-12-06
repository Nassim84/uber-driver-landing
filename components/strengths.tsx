import { Clock, CreditCard, Car, HeartHandshake, MapPinned, ShieldCheck } from "lucide-react"
import { getDictionary, type Locale } from "@/lib/i18n"

const ICONS = [Clock, Car, ShieldCheck, HeartHandshake, MapPinned, CreditCard]

export function Strengths({ locale = "fr" }: { locale?: Locale }) {
  const t = getDictionary(locale).strengths

  return (
    <section id="priorite" className="scroll-mt-20 border-y border-border bg-card/40 py-20 lg:py-28">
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

        <div className="reveal-stagger mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => {
            const Icon = ICONS[i]
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-background p-7 transition-colors hover:border-primary/40"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/12 text-primary transition-transform group-hover:scale-105">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

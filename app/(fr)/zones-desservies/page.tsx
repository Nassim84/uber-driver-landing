import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, MapPin, Phone } from "lucide-react";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { QuoteSection } from "@/components/quote-section";
import { RideLink } from "@/components/ride-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDestination } from "@/lib/destinations";
import { getDictionary } from "@/lib/i18n";
import { BUSINESS, SITE_URL } from "@/lib/json-ld";
import { ZONES } from "@/lib/zones";

const PATH = "/zones-desservies";
const TITLE = "VTC Vaucluse, Bouches-du-Rhône, Var et Gard";
const DESCRIPTION =
	"Toutes les villes où je viens vous chercher en VTC : Avignon, Orange, Carpentras, Cavaillon, Aix, Marseille, Toulon, Nîmes, Montpellier. Devis gratuit.";

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	openGraph: {
		type: "website",
		locale: "fr_FR",
		siteName: "N-drive",
		url: PATH,
		title: `${TITLE} | N-drive`,
		description: DESCRIPTION,
		images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Berline de chauffeur privé N-drive" }],
	},
};

const TRANSFERS = ["vtc-gare-tgv-avignon", "transfert-aeroport-avignon", "transfert-aeroport-marseille"];

const FAQ = {
	eyebrow: "Bon à savoir",
	title: "Questions sur la zone",
	items: [
		{
			question: "Ma commune n’est pas dans la liste, pouvez-vous venir ?",
			answer:
				"Probablement. La liste reprend les villes et les villages les plus demandés, pas tous ceux où je peux aller. Envoyez une demande avec votre adresse, je vous réponds rapidement.",
		},
		{
			question: "Faut-il que le trajet parte d’Avignon ?",
			answer:
				"Non. Je peux vous prendre à Cavaillon pour aller à Marseille, ou à Nîmes pour aller à Uzès. Comme je pars d’Avignon, le temps d’approche compte dans le devis, et vous connaissez le prix avant d’accepter.",
		},
		{
			question: "Combien de temps à l’avance faut-il réserver ?",
			answer:
				"Autour d’Avignon, quelques heures suffisent souvent. Pour Marseille, Toulon, Montpellier ou plus loin, prévoyez un ou deux jours. En juillet et en août, le plus tôt possible.",
		},
	],
};

export default function ZonesPage() {
	const t = getDictionary("fr").destinationPage;

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{ "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}/` },
					{ "@type": "ListItem", position: 2, name: t.zones, item: `${SITE_URL}${PATH}` },
				],
			},
			{
				"@type": "Service",
				name: "Chauffeur VTC en Provence",
				serviceType: t.serviceType,
				description: DESCRIPTION,
				url: `${SITE_URL}${PATH}`,
				areaServed: ZONES.map((z) => ({ "@type": "AdministrativeArea", name: z.name })),
				provider: BUSINESS,
			},
		],
	};

	return (
		<div className="min-h-screen bg-background text-foreground">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
			<SiteHeader />
			<main>
				<section className="mx-auto max-w-7xl px-4 pt-32 pb-14 sm:px-6 lg:px-8 lg:pt-40">
					<nav aria-label={t.breadcrumbLabel} className="text-sm text-muted-foreground">
						<ol className="flex flex-wrap items-center gap-1.5">
							<li className="flex items-center gap-1.5">
								<Link href="/" className="transition-colors hover:text-primary">
									{t.home}
								</Link>
								<ChevronRight className="size-3.5" aria-hidden="true" />
							</li>
							<li className="text-foreground">{t.zones}</li>
						</ol>
					</nav>

					<div className="max-w-3xl">
						<h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">
							Où je viens vous chercher en VTC
						</h1>
						<p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
							Je pars d’Avignon et je roule dans le Vaucluse, les Bouches-du-Rhône, le Gard, le Var et
							jusqu’à Montpellier. Choisissez votre ville pour voir le temps de trajet, les gares et les
							lieux que je dessers.
						</p>
						<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
							<RideLink
								label={getDictionary("fr").film.ctaTransition}
								className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-transform hover:-translate-y-0.5"
							>
								{t.cta}
								<ArrowRight className="size-5" />
							</RideLink>
							<a
								href="tel:+33767603284"
								className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-base font-semibold transition-colors hover:bg-card"
							>
								<Phone className="size-5" />
								+33 7 67 60 32 84
							</a>
						</div>
					</div>

					<h2 className="mt-14 font-display text-xl font-bold">Gares et aéroports</h2>
					<ul className="mt-5 flex flex-wrap gap-3">
						{TRANSFERS.map((slug) => (
							<li key={slug}>
								<Link
									href={`/${slug}`}
									className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
								>
									<MapPin className="size-4 text-primary" />
									{getDestination(slug)?.name}
								</Link>
							</li>
						))}
					</ul>
				</section>

				{ZONES.map((zone) => (
					<section
						key={zone.code}
						id={`zone-${zone.code}`}
						className="scroll-mt-20 border-t border-border py-14 odd:bg-card/40 lg:py-16"
					>
						<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
							<h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
								VTC {zone.inName} ({zone.code})
							</h2>
							<p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground text-pretty">{zone.text}</p>

							<ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
								{Object.entries(zone.pages).map(([slug, communes]) => {
									const [city, ...around] = communes;
									return (
										<li key={slug}>
											<Link
												href={`/${slug}`}
												className="group flex h-full flex-col rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/40"
											>
												<span className="flex items-center justify-between gap-3 font-display font-semibold transition-colors group-hover:text-primary">
													VTC {city}
													<ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
												</span>
												{around.length > 0 && (
													<span className="mt-2 text-sm leading-relaxed text-muted-foreground">
														{around.join(", ")}
													</span>
												)}
											</Link>
										</li>
									);
								})}
							</ul>
						</div>
					</section>
				))}

				<QuoteSection />
				<Faq content={FAQ} />
				<Contact />
			</main>
			<SiteFooter />
		</div>
	);
}

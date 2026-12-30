import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Clock, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { QuoteSection } from "@/components/quote-section";
import { Reviews } from "@/components/reviews";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { SiteFooter } from "@/components/site-footer";
import { RideLink } from "@/components/ride-link";
import { destinationPath, getDestination, getDestinations } from "@/lib/destinations";
import { getDictionary, HOME_PATH, type Locale } from "@/lib/i18n";
import { BUSINESS, SITE_URL } from "@/lib/json-ld";
import { nbsp } from "@/lib/utils";
import { communesOf, zoneOf } from "@/lib/zones";

const ZONES_PATH = "/zones-desservies";
const OTHER: Record<Locale, Locale> = { fr: "en", en: "fr" };

/** Chemins de la page dans chaque langue où elle existe, pour les balises hreflang */
function languagePaths(locale: Locale, slug: string, alternate?: string) {
	const paths: Partial<Record<Locale, string>> = { [locale]: destinationPath(locale, slug) };
	if (alternate) paths[OTHER[locale]] = destinationPath(OTHER[locale], alternate);
	return paths;
}

export function destinationMetadata(locale: Locale, slug: string): Metadata {
	const destination = getDestination(slug, locale);
	if (!destination) return {};

	const t = getDictionary(locale).destinationPage;
	const url = destinationPath(locale, destination.slug);
	const paths = languagePaths(locale, destination.slug, destination.alternate);
	return {
		title: destination.title,
		description: destination.description,
		alternates: {
			canonical: url,
			// Sans équivalent dans l'autre langue, pas de hreflang : la page reste seule
			...(destination.alternate && {
				languages: { ...paths, "x-default": paths.fr },
			}),
		},
		openGraph: {
			type: "website",
			locale: t.ogLocale,
			siteName: "N-drive",
			url,
			title: `${destination.title} | N-drive`,
			description: destination.description,
			images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: t.ogImageAlt }],
		},
	};
}

export function DestinationPage({ locale, slug }: { locale: Locale; slug: string }) {
	const destination = getDestination(slug, locale);
	if (!destination) notFound();

	const t = getDictionary(locale).destinationPage;
	const home = HOME_PATH[locale];
	const url = `${SITE_URL}${destinationPath(locale, destination.slug)}`;
	const alternateHref = destination.alternate
		? destinationPath(OTHER[locale], destination.alternate)
		: undefined;

	const zone = zoneOf(destination.department);
	const communes = locale === "fr" ? communesOf(destination.slug) : [];
	// Communes que la page ne cite pas déjà dans son titre ou sa liste de lieux
	const listed = [destination.name, ...destination.places].join(" ");
	const otherCommunes = communes.filter((c) => !listed.includes(c));

	// La page « zones desservies » n'existe qu'en français
	const crumbs = [
		{ name: t.home, path: home },
		...(locale === "fr" ? [{ name: t.zones, path: ZONES_PATH }] : []),
	];

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					...crumbs.map((c, i) => ({
						"@type": "ListItem",
						position: i + 1,
						name: c.name,
						item: `${SITE_URL}${c.path}`,
					})),
					{ "@type": "ListItem", position: crumbs.length + 1, name: destination.name, item: url },
				],
			},
			{
				"@type": "Service",
				name: destination.h1,
				serviceType: t.serviceType,
				description: destination.description,
				url,
				inLanguage: locale,
				areaServed: (communes.length > 0 ? communes : [destination.name]).map((name) => ({
					"@type": "City",
					name,
					...(zone && { containedInPlace: { "@type": "AdministrativeArea", name: zone.name } }),
				})),
				provider: BUSINESS,
			},
		],
	};
	const all = getDestinations(locale).filter((d) => d.slug !== destination.slug);
	const others = destination.nearby
		? destination.nearby.flatMap((slug) => all.find((d) => d.slug === slug) ?? [])
		: all;

	return (
		<div className="min-h-screen bg-background text-foreground">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<SiteHeader locale={locale} alternateHref={alternateHref} />
			<main>
				<section className="relative isolate overflow-hidden">
					<div className="absolute inset-0 -z-10">
						{/* Même nom que la photo de la carte sur l'accueil : elle grandit jusqu'ici */}
						<ViewTransition name={`dest-${destination.slug}`} share="dest-photo" default="none">
							<div className="absolute inset-0">
								<Image
									src={destination.image}
									alt={destination.imageAlt}
									fill
									priority
									sizes="100vw"
									className="object-cover"
								/>
								{/* Dégradés dans la même boîte : la photo s'assombrit pendant le mouvement, sans saut à la fin */}
								<div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
								<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
							</div>
						</ViewTransition>
					</div>

					<ViewTransition enter="dest-enter" default="none">
					<div className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8 lg:pt-40 lg:pb-28">
						<nav aria-label={t.breadcrumbLabel} className="text-sm text-muted-foreground">
							<ol className="flex flex-wrap items-center gap-1.5">
								{crumbs.map((c) => (
									<li key={c.path} className="flex items-center gap-1.5">
										<Link href={c.path} className="transition-colors hover:text-primary">
											{c.name}
										</Link>
										<ChevronRight className="size-3.5" aria-hidden="true" />
									</li>
								))}
								<li className="text-foreground">{destination.name}</li>
							</ol>
						</nav>

						<div className="max-w-2xl">
							<h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
								{destination.h1}
							</h1>
							<p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
								{nbsp(destination.intro)}
							</p>

							<div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
								<RideLink
									label={getDictionary(locale).film.ctaTransition}
									className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition-transform hover:-translate-y-0.5"
								>
									{t.cta}
									<ArrowRight className="size-5" />
								</RideLink>
								<a
									href="tel:+33767603284"
									className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-card"
								>
									<Phone className="size-5" />
									+33 7 67 60 32 84
								</a>
							</div>
						</div>
					</div>
					</ViewTransition>
				</section>

				<section className="border-y border-border bg-card/40 py-20 lg:py-24">
					<div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_380px] lg:gap-16 lg:px-8">
						<div className="reveal-stagger grid content-start gap-10">
							{destination.sections.map((section) => (
								<div key={section.title}>
									<h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
										{nbsp(section.title)}
									</h2>
									<p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
										{nbsp(section.text)}
									</p>
								</div>
							))}
						</div>

						<aside className="reveal h-fit rounded-2xl border border-border bg-background p-6 sm:p-8">
							<h2 className="font-display text-lg font-semibold">{t.placesTitle}</h2>
							<ul className="mt-5 grid gap-3">
								{destination.places.map((place) => (
									<li key={place} className="flex items-start gap-3 text-sm text-foreground/90">
										<MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
										{place}
									</li>
								))}
							</ul>
							{otherCommunes.length > 0 && (
								<p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
									{t.alsoServes} {otherCommunes.join(", ")}.
								</p>
							)}
							{destination.travel && (
								<p className="mt-6 flex items-start gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
									<Clock className="mt-0.5 size-4 shrink-0 text-primary" />
									{destination.travel}
								</p>
							)}
							<p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
								{t.quoteNote}
							</p>
						</aside>
					</div>
				</section>

				<QuoteSection locale={locale} />
				<Reviews locale={locale} />

				{destination.faq && (
					<Faq
						locale={locale}
						content={{ eyebrow: t.faqEyebrow, title: t.faqTitle, items: destination.faq }}
					/>
				)}

				{others.length > 0 && (
					<section className="py-20 lg:py-24">
						<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
							<h2 className="text-center font-display text-2xl font-bold tracking-tight sm:text-3xl">
								{destination.nearby ? t.nearbyTitle : t.othersTitle}
							</h2>
							<ul className="reveal-stagger mt-10 flex flex-wrap justify-center gap-3">
								{others.map((d) => (
									<li key={d.slug}>
										<Link
											href={d.path}
											className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
										>
											<MapPin className="size-4 text-primary" />
											{locale === "fr" && d.slug.startsWith("vtc-") ? `VTC ${d.name}` : d.name}
										</Link>
									</li>
								))}
							</ul>
							{locale === "fr" && (
								<p className="mt-8 text-center">
									<Link
										href={ZONES_PATH}
										className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
									>
										{t.allZones}
										<ArrowRight className="size-4" />
									</Link>
								</p>
							)}
						</div>
					</section>
				)}

				<Contact locale={locale} />
			</main>
			<SiteFooter locale={locale} />
		</div>
	);
}

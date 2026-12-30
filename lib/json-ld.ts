import { HOME_PATH, type Locale } from "@/lib/i18n";
import { ZONES } from "@/lib/zones";

export const SITE_URL = "https://ndrive.fr";

/** Départements + ville principale de chaque page */
const AREA_SERVED = [
	...ZONES.map((z) => ({ "@type": "AdministrativeArea", name: z.name })),
	...[...new Set(ZONES.flatMap((z) => Object.values(z.pages).map((cities) => cities[0])))].map((name) => ({
		"@type": "City",
		name,
	})),
];

/** Coordonnées de l'entreprise (nom, téléphone, zone) : identiques sur toutes les pages */
export const BUSINESS = {
	"@type": "LocalBusiness",
	"@id": `${SITE_URL}/#business`,
	name: "N-drive",
	telephone: "+33767603284",
	url: `${SITE_URL}/`,
	image: `${SITE_URL}/images/og-image.jpg`,
	priceRange: "€€",
	// Zone d'intervention sans adresse précise, comme sur la fiche Google
	address: {
		"@type": "PostalAddress",
		addressLocality: "Avignon",
		postalCode: "84000",
		addressRegion: "Provence-Alpes-Côte d'Azur",
		addressCountry: "FR",
	},
};

const TEXT: Record<
	Locale,
	{ description: string; payment: string; catalog: string; services: string[] }
> = {
	fr: {
		description:
			"Chauffeur privé VTC basé à Avignon, disponible 24h/24 et 7j/7 : transferts aéroports et gares TGV, trajets professionnels et personnels en Provence.",
		payment: "Carte bancaire, Espèces, Virement",
		catalog: "Services de chauffeur privé VTC",
		services: [
			"Transfert aéroport",
			"Transfert gare TGV",
			"Trajet professionnel",
			"Trajet personnel et soirée",
		],
	},
	en: {
		description:
			"Private driver based in Avignon, available 24/7: airport and TGV station transfers, business and leisure trips across Provence.",
		payment: "Card, Cash, Bank transfer",
		catalog: "Private driver services",
		services: [
			"Airport transfer",
			"TGV station transfer",
			"Business trip",
			"Leisure and evening trip",
		],
	},
};

/** Données structurées de la page d'accueil (WebSite + LocalBusiness) */
export function homeJsonLd(locale: Locale) {
	const t = TEXT[locale];
	const pageUrl = `${SITE_URL}${HOME_PATH[locale] === "/" ? "/" : HOME_PATH[locale]}`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				// Aide Google à afficher « N-drive » comme nom du site dans les résultats
				"@type": "WebSite",
				"@id": `${SITE_URL}/#website`,
				url: `${SITE_URL}/`,
				name: "N-drive",
				alternateName: ["Ndrive", "N drive"],
				inLanguage: ["fr-FR", "en"],
				publisher: { "@id": `${SITE_URL}/#business` },
			},
			{
				...BUSINESS,
				description: t.description,
				url: pageUrl,
				email: "ned.driver84@gmail.com",
				logo: `${SITE_URL}/apple-icon.png`,
				paymentAccepted: t.payment,
				currenciesAccepted: "EUR",
				geo: {
					"@type": "GeoCoordinates",
					latitude: 43.9493,
					longitude: 4.8055,
				},
				areaServed: AREA_SERVED,
				openingHoursSpecification: {
					"@type": "OpeningHoursSpecification",
					dayOfWeek: [
						"Monday",
						"Tuesday",
						"Wednesday",
						"Thursday",
						"Friday",
						"Saturday",
						"Sunday",
					],
					opens: "00:00",
					closes: "23:59",
				},
				hasOfferCatalog: {
					"@type": "OfferCatalog",
					name: t.catalog,
					itemListElement: t.services.map((name) => ({
						"@type": "Offer",
						itemOffered: { "@type": "Service", name },
					})),
				},
				sameAs: ["https://maps.google.com/?cid=801971343267929717"],
			},
		],
	};
}

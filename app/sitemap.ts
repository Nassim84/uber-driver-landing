import type { MetadataRoute } from "next";
import { destinationPath, getDestinations } from "@/lib/destinations";

const BASE_URL = "https://ndrive.fr";

// Dates de vraie modification : si tout change à chaque déploiement, Google ignore l’information
const CONTENT_UPDATED = "2026-12-30";
const EN_UPDATED = "2026-12-13";
const LEGAL_UPDATED = "2026-12-08";

// Généré au build : chaque page ajoutée dans lib/destinations.ts y apparaît automatiquement
export default function sitemap(): MetadataRoute.Sitemap {
	const homeLanguages = { fr: `${BASE_URL}/`, en: `${BASE_URL}/en` };

	const destinations = (["fr", "en"] as const).flatMap((locale) =>
		getDestinations(locale).map((d) => ({
			url: `${BASE_URL}${d.path}`,
			lastModified: d.updated ?? EN_UPDATED,
			changeFrequency: "monthly" as const,
			priority: 0.8,
			// Page traduite : on déclare les deux versions pour Google
			...(d.alternate && {
				alternates: {
					languages: {
						[locale]: `${BASE_URL}${d.path}`,
						[locale === "fr" ? "en" : "fr"]: `${BASE_URL}${destinationPath(locale === "fr" ? "en" : "fr", d.alternate)}`,
					},
				},
			}),
		})),
	);

	return [
		{
			url: `${BASE_URL}/`,
			lastModified: CONTENT_UPDATED,
			changeFrequency: "monthly",
			priority: 1,
			alternates: { languages: homeLanguages },
		},
		{
			url: `${BASE_URL}/en`,
			lastModified: EN_UPDATED,
			changeFrequency: "monthly",
			priority: 0.9,
			alternates: { languages: homeLanguages },
		},
		{
			url: `${BASE_URL}/zones-desservies`,
			lastModified: CONTENT_UPDATED,
			changeFrequency: "monthly",
			priority: 0.9,
		},
		...destinations,
		{ url: `${BASE_URL}/mentions-legales`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 },
		{
			url: `${BASE_URL}/politique-de-confidentialite`,
			lastModified: LEGAL_UPDATED,
			changeFrequency: "yearly",
			priority: 0.3,
		},
	];
}

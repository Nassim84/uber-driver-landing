import type { MetadataRoute } from "next";
import { destinationPath, getDestinations } from "@/lib/destinations";

const BASE_URL = "https://ndrive.fr";

// Généré au build : chaque page ajoutée dans lib/destinations.ts y apparaît automatiquement
export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();
	const homeLanguages = { fr: `${BASE_URL}/`, en: `${BASE_URL}/en` };

	const destinations = (["fr", "en"] as const).flatMap((locale) =>
		getDestinations(locale).map((d) => ({
			url: `${BASE_URL}${d.path}`,
			lastModified,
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
			lastModified,
			changeFrequency: "monthly",
			priority: 1,
			alternates: { languages: homeLanguages },
		},
		{
			url: `${BASE_URL}/en`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.9,
			alternates: { languages: homeLanguages },
		},
		...destinations,
		{ url: `${BASE_URL}/mentions-legales`, lastModified, changeFrequency: "yearly", priority: 0.3 },
		{
			url: `${BASE_URL}/politique-de-confidentialite`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.3,
		},
	];
}

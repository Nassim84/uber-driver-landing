/**
 * Communes desservies, par département : alimente la page /zones-desservies, la ligne
 * « J'interviens aussi à… » des pages villes et le champ areaServed des données structurées.
 *
 * Y figurent toutes les communes de plus de 10 000 habitants des cinq départements
 * (population : geo.api.gouv.fr, décembre 2026), plus celles de 5 000 habitants et plus du
 * Vaucluse et quelques villages très demandés.
 */

export type DepartmentCode = "84" | "13" | "83" | "30" | "34";

export type Zone = {
	code: DepartmentCode;
	name: string;
	/** « dans le Vaucluse » : pour les phrases */
	inName: string;
	text: string;
	/** Slug d'une page de lib/destinations → communes couvertes par cette page */
	pages: Record<string, string[]>;
};

export const ZONES: Zone[] = [
	{
		code: "84",
		name: "Vaucluse",
		inName: "dans le Vaucluse",
		text: "C’est mon secteur de tous les jours. Je pars d’Avignon, donc la plupart de ces villes sont à moins d’une heure, y compris pour une demande dans la journée.",
		pages: {
			"vtc-avignon": ["Avignon", "Montfavet"],
			"vtc-le-pontet": ["Le Pontet", "Vedène", "Morières-lès-Avignon", "Saint-Saturnin-lès-Avignon"],
			"vtc-sorgues": ["Sorgues", "Entraigues-sur-la-Sorgue", "Bédarrides", "Châteauneuf-du-Pape"],
			"vtc-orange": ["Orange", "Courthézon", "Jonquières", "Piolenc"],
			"vtc-carpentras": ["Carpentras", "Monteux", "Pernes-les-Fontaines", "Mazan", "Aubignan", "Sarrians"],
			"vtc-cavaillon": ["Cavaillon", "Caumont-sur-Durance"],
			"vtc-l-isle-sur-la-sorgue": ["L’Isle-sur-la-Sorgue", "Le Thor", "Fontaine-de-Vaucluse"],
			"vtc-apt-luberon": ["Apt", "Gordes", "Roussillon", "Bonnieux"],
			"vtc-pertuis": ["Pertuis", "Lourmarin", "La Tour-d’Aigues"],
			"vtc-bollene": ["Bollène", "Valréas"],
			"vtc-vaison-la-romaine": ["Vaison-la-Romaine", "Malaucène", "Gigondas"],
		},
	},
	{
		code: "13",
		name: "Bouches-du-Rhône",
		inName: "dans les Bouches-du-Rhône",
		text: "Des Alpilles à Cassis, avec l’aéroport de Marignane au milieu. Pour les villes les plus éloignées d’Avignon, réservez si possible un ou deux jours avant.",
		pages: {
			"vtc-marseille": ["Marseille", "Allauch", "Plan-de-Cuques", "Septèmes-les-Vallons"],
			"vtc-aix-en-provence": ["Aix-en-Provence", "Gardanne", "Bouc-Bel-Air", "Cabriès", "Fuveau", "Trets", "Lambesc"],
			"vtc-arles": ["Arles", "Saint-Martin-de-Crau"],
			"vtc-chateaurenard": ["Châteaurenard", "Noves", "Barbentane"],
			"vtc-saint-remy-de-provence": ["Saint-Rémy-de-Provence", "Les Baux-de-Provence", "Maussane-les-Alpilles"],
			"vtc-tarascon-beaucaire": ["Tarascon"],
			"vtc-salon-de-provence": ["Salon-de-Provence", "Pélissanne", "Lançon-Provence", "La Fare-les-Oliviers"],
			"vtc-istres-miramas": ["Istres", "Miramas", "Fos-sur-Mer"],
			"vtc-martigues": ["Martigues", "Port-de-Bouc", "Châteauneuf-les-Martigues"],
			"vtc-vitrolles-marignane": ["Vitrolles", "Marignane", "Les Pennes-Mirabeau", "Berre-l’Étang", "Rognac", "Gignac-la-Nerthe"],
			"vtc-aubagne": ["Aubagne", "Auriol"],
			"vtc-la-ciotat-cassis": ["La Ciotat", "Cassis"],
		},
	},
	{
		code: "83",
		name: "Var",
		inName: "dans le Var",
		text: "Entre 1 h 30 et 2 h 40 de route depuis Avignon. Je m’y rends sur réservation, pour des trajets longs : vacances, ferry, mariage, déplacement professionnel.",
		pages: {
			"vtc-toulon": ["Toulon", "La Seyne-sur-Mer", "Six-Fours-les-Plages", "La Garde", "La Valette-du-Var", "Ollioules", "Le Pradet", "La Farlède", "Solliès-Pont", "Cuers"],
			"vtc-hyeres": ["Hyères", "La Crau", "La Londe-les-Maures", "Carqueiranne"],
			"vtc-sanary-bandol": ["Sanary-sur-Mer", "Bandol", "Saint-Cyr-sur-Mer", "Le Beausset", "Le Castellet"],
			"vtc-brignoles-saint-maximin": ["Brignoles", "Saint-Maximin-la-Sainte-Baume"],
			"vtc-draguignan": ["Draguignan", "Le Muy", "Vidauban", "Lorgues", "Le Luc"],
			"vtc-frejus-saint-raphael": ["Fréjus", "Saint-Raphaël", "Roquebrune-sur-Argens"],
			"vtc-saint-tropez": ["Saint-Tropez", "Sainte-Maxime", "Cogolin", "Grimaud"],
		},
	},
	{
		code: "30",
		name: "Gard",
		inName: "dans le Gard",
		text: "Il commence de l’autre côté du Rhône : Villeneuve est à dix minutes, Nîmes à trois quarts d’heure.",
		pages: {
			"vtc-nimes": ["Nîmes", "Saint-Gilles", "Vauvert"],
			"vtc-villeneuve-les-avignon": ["Villeneuve-lès-Avignon", "Les Angles", "Rochefort-du-Gard"],
			"vtc-tarascon-beaucaire": ["Beaucaire"],
			"vtc-uzes-pont-du-gard": ["Uzès", "Remoulins"],
			"vtc-bagnols-sur-ceze": ["Bagnols-sur-Cèze", "Pont-Saint-Esprit"],
			"vtc-ales": ["Alès", "Anduze"],
		},
	},
	{
		code: "34",
		name: "Hérault",
		inName: "dans l’Hérault",
		text: "Surtout Montpellier, ses deux gares et son aéroport. Je peux aller plus loin, jusqu’à Sète ou Béziers, si vous réservez à l’avance.",
		pages: {
			"vtc-montpellier": [
				"Montpellier",
				"Castelnau-le-Lez",
				"Lattes",
				"Mauguio",
				"Pérols",
				"Juvignac",
				"Saint-Jean-de-Védas",
				"Saint-Gély-du-Fesc",
				"Villeneuve-lès-Maguelone",
				"Lunel",
				"Frontignan",
				"Sète",
				"Mèze",
				"Agde",
				"Béziers",
			],
		},
	},
];

/** Toutes les communes couvertes par une page (Tarascon et Beaucaire sont dans deux départements) */
export function communesOf(slug: string): string[] {
	return ZONES.flatMap((z) => z.pages[slug] ?? []);
}

export function zoneOf(code?: DepartmentCode): Zone | undefined {
	return ZONES.find((z) => z.code === code);
}

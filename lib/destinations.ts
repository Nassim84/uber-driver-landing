import { DESTINATIONS_PROVENCE } from "@/lib/destinations-provence";
import type { Locale } from "@/lib/i18n";
import type { DepartmentCode } from "@/lib/zones";

export type Destination = {
	slug: string;
	/** Slug de la même page dans l’autre langue, pour les balises hreflang */
	alternate?: string;
	/** Nom court pour les liens et les cartes */
	name: string;
	/** Balise <title>, complétée par « | N-drive » via le layout */
	title: string;
	description: string;
	h1: string;
	intro: string;
	image: string;
	imageAlt: string;
	sections: { title: string; text: string }[];
	places: string[];
	/** Temps de trajet indicatif, sans prix (tout passe par le devis) */
	travel?: string;
	department?: DepartmentCode;
	/** Questions propres à cette ville (pas de copier-coller d'une page à l'autre) */
	faq?: { question: string; answer: string }[];
	/** Pages voisines à lier en bas de page ; sinon, toutes les autres */
	nearby?: string[];
	/** Dernière vraie modification du contenu (AAAA-MM-JJ), pour le sitemap */
	updated?: string;
};

const DESTINATIONS_MAIN: Destination[] = [
	{
		slug: "vtc-avignon",
		department: "84",
		updated: "2026-12-30",
		faq: [
			{
				question: "Pouvez-vous entrer dans l’intra-muros ?",
				answer:
					"Oui, dans la plupart des rues ouvertes aux voitures. Certaines zones sont piétonnes ou fermées par des bornes : dans ce cas, je vous attends à la porte des remparts la plus proche.",
			},
			{
				question: "Où se retrouver pendant le Festival ?",
				answer:
					"En juillet, on choisit une porte des remparts ou un parking facile à trouver, car le centre est en grande partie fermé. Je vous confirme le point exact à la réservation.",
			},
		],
		nearby: ["vtc-gare-tgv-avignon", "transfert-aeroport-avignon", "vtc-le-pontet", "vtc-villeneuve-les-avignon", "vtc-sorgues", "vtc-chateaurenard"],
		alternate: "private-driver-avignon",
		name: "Avignon",
		title: "VTC Avignon : chauffeur privé 24h/24",
		description:
			"Votre chauffeur VTC à Avignon, jour et nuit : centre-ville, gare TGV, aéroport, Le Pontet, Villeneuve-lès-Avignon. Devis gratuit, je vous rappelle vite.",
		h1: "VTC à Avignon : intra-muros, gares et alentours",
		intro:
			"J’habite Avignon et j’y roule tous les jours. Que vous alliez à l’autre bout de la ville ou dans un village à côté, je vous y emmène, de jour comme de nuit, avec un prix fixé avant de partir.",
		image: "/images/avignon.webp",
		imageAlt: "Pont d’Avignon et palais des Papes au coucher du soleil",
		sections: [
			{
				title: "Un chauffeur d’ici, disponible 24h/24",
				text: "Un rendez-vous pro, une soirée en ville, un retour de restaurant ou un départ à 4 h du matin : je viens vous chercher où vous voulez, intra-muros ou en périphérie. Les petites rues du centre historique, je les connais bien.",
			},
			{
				title: "Gares, aéroports et villes de la région",
				text: "Depuis Avignon, je vous dépose à la gare TGV, à la gare centre, à l’aéroport Avignon-Provence ou à celui de Marseille. Je fais aussi Aix-en-Provence, Nîmes, Arles et Montpellier.",
			},
			{
				title: "Pendant le Festival d’Avignon",
				text: "En juillet, rouler et se garer en ville devient vite un casse-tête. Réservez pour vos spectacles et vos soirées : je vous dépose au plus près et je reviens vous chercher à l’heure prévue.",
			},
		],
		places: [
			"Centre historique (intra-muros)",
			"Gare d’Avignon Centre",
			"Gare d’Avignon TGV",
			"Aéroport Avignon-Provence",
			"Le Pontet",
			"Villeneuve-lès-Avignon",
			"Montfavet",
			"Les Angles",
		],
	},
	{
		slug: "vtc-gare-tgv-avignon",
		department: "84",
		updated: "2026-12-30",
		faq: [
			{
				question: "Avignon TGV et Avignon Centre, est-ce la même gare ?",
				answer:
					"Non. Avignon TGV est à Courtine, au sud de la ville, et Avignon Centre est au pied des remparts. Vérifiez votre billet et indiquez la bonne gare dans le devis.",
			},
			{
				question: "Où vous retrouver à la sortie du train ?",
				answer:
					"Devant la gare. On fixe le point exact à la réservation et vous avez mon numéro : appelez-moi en descendant du train si vous ne me voyez pas.",
			},
		],
		nearby: ["vtc-avignon", "vtc-saint-remy-de-provence", "vtc-apt-luberon", "vtc-chateaurenard", "vtc-uzes-pont-du-gard", "vtc-orange"],
		alternate: "avignon-tgv-station-transfer",
		name: "Gare TGV d’Avignon",
		title: "VTC gare TGV Avignon : chauffeur à votre arrivée",
		description:
			"Un VTC qui vous attend à la gare d’Avignon TGV, à la descente du train. Retard ? J’attends sans frais. Trajets vers Avignon et toute la région.",
		h1: "VTC à la gare TGV d’Avignon",
		intro:
			"La gare d’Avignon TGV est à Courtine, à quelques kilomètres au sud du centre. Quand vous descendez du train, je suis là. On charge les valises et on part directement chez vous ou à votre hôtel.",
		image: "/images/hero-car.webp",
		imageAlt: "Berline de chauffeur privé N-drive",
		sections: [
			{
				title: "Train en retard ? Pas de frais",
				text: "Je suis l’heure d’arrivée de votre train. S’il a du retard, je vous attends, sans supplément. Pas besoin de chercher un taxi ni de faire la queue à la sortie.",
			},
			{
				title: "Vers le centre-ville et toute la région",
				text: "Depuis la gare TGV, je vous emmène dans le centre d’Avignon, au Pontet ou à Villeneuve-lès-Avignon, mais aussi à Arles, Nîmes, Aix-en-Provence ou dans les villages du Vaucluse.",
			},
			{
				title: "Pour vos départs aussi",
				text: "Un train tôt le matin ? Réservez la veille : je passe vous prendre chez vous ou à l’hôtel et je vous dépose devant la gare, avec de l’avance.",
			},
		],
		places: [
			"Gare d’Avignon TGV (Courtine)",
			"Gare d’Avignon Centre",
			"Centre-ville d’Avignon",
			"Hôtels du Grand Avignon",
			"Le Pontet",
			"Villeneuve-lès-Avignon",
		],
		travel: "Gare TGV → centre d’Avignon : environ 10 à 15 minutes, selon la circulation.",
	},
	{
		slug: "transfert-aeroport-marseille",
		department: "13",
		updated: "2026-12-30",
		faq: [
			{
				question: "Combien de temps faut-il d’Avignon à l’aéroport de Marseille ?",
				answer:
					"Environ 1 heure par l’A7. Le matin et en fin de journée, je prévois une marge de 20 à 30 minutes pour l’approche de Marignane.",
			},
			{
				question: "Mon vol est annulé, que se passe-t-il ?",
				answer:
					"Prévenez-moi dès que vous le savez. On décale le trajet à votre nouveau vol, sans refaire toute la demande.",
			},
		],
		nearby: ["transfert-aeroport-avignon", "vtc-vitrolles-marignane", "vtc-cavaillon", "vtc-salon-de-provence", "vtc-marseille", "vtc-aix-en-provence"],
		alternate: "marseille-airport-transfer",
		name: "Aéroport Marseille Provence",
		title: "Transfert aéroport Marseille depuis Avignon en VTC",
		description:
			"VTC entre Avignon et l’aéroport Marseille Provence (Marignane). Je suis votre vol et je vous attends en cas de retard, sans frais. Devis gratuit.",
		h1: "Transfert VTC Avignon – Aéroport Marseille Provence",
		intro:
			"Vous prenez l’avion à Marseille ? Je vous conduis d’Avignon jusqu’au terminal et je reviens vous chercher au retour. Pas de parking longue durée à payer, pas de navette avec changement.",
		image: "/images/aeroport.webp",
		imageAlt: "Terminal d’aéroport avec un avion au décollage",
		sections: [
			{
				title: "Partir sans courir",
				text: "Je cale l’heure de départ selon votre vol et la circulation, pour vous déposer en avance au terminal 1 ou 2. Vol à 6 h du matin ? Pas de souci, je travaille 24h/24.",
			},
			{
				title: "Au retour, je vous attends",
				text: "Je suis l’arrivée de votre vol. S’il a du retard, j’attends, sans frais en plus, et je vous retrouve à la sortie pour charger les bagages.",
			},
			{
				title: "Familles et animaux bienvenus",
				text: "J’ai un siège enfant et les animaux sont acceptés. Précisez-le simplement dans votre demande de devis.",
			},
		],
		places: [
			"Aéroport Marseille Provence – Terminal 1",
			"Aéroport Marseille Provence – Terminal 2",
			"Avignon et ses environs",
			"Gare d’Avignon TGV",
			"Aix-en-Provence",
		],
		travel: "Avignon → aéroport Marseille Provence : environ 1 heure, selon la circulation.",
	},
	{
		slug: "vtc-aix-en-provence",
		department: "13",
		updated: "2026-12-30",
		faq: [
			{
				question: "Aix TGV ou Avignon TGV, quelle gare choisir ?",
				answer:
					"Cela dépend de votre point de départ et des horaires. Depuis Aix, la gare d’Aix TGV est à une vingtaine de minutes. Depuis le Vaucluse, Avignon TGV est presque toujours plus pratique.",
			},
			{
				question: "Pouvez-vous attendre pendant mon rendez-vous à Aix ?",
				answer:
					"Oui. Indiquez la durée prévue dans le devis. Si la réunion déborde, un message suffit.",
			},
		],
		nearby: ["vtc-pertuis", "vtc-marseille", "vtc-salon-de-provence", "transfert-aeroport-marseille", "vtc-brignoles-saint-maximin", "vtc-aubagne"],
		alternate: "private-driver-aix-en-provence",
		name: "Aix-en-Provence",
		title: "VTC Aix-en-Provence : chauffeur privé depuis Avignon",
		description:
			"VTC entre Avignon et Aix-en-Provence : gare d’Aix TGV, centre-ville, rendez-vous pro ou soirée. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Aix-en-Provence",
		intro:
			"Un rendez-vous d’affaires, un train à Aix TGV ou un dîner sur le cours Mirabeau ? Je vous emmène d’Avignon à Aix-en-Provence et je vous ramène quand vous voulez.",
		image: "/images/aix.webp",
		imageAlt: "Cours Mirabeau et fontaine de la Rotonde à Aix-en-Provence",
		sections: [
			{
				title: "Trajets professionnels",
				text: "Pendant le trajet, vous pouvez travailler ou passer vos appels tranquillement. Je vous dépose devant votre rendez-vous, au pôle d’activités ou en centre-ville, et je vous ramène à l’heure prévue.",
			},
			{
				title: "Gare d’Aix-en-Provence TGV",
				text: "La gare TGV d’Aix est sur le plateau de l’Arbois, à une quinzaine de kilomètres du centre. Je vous y dépose ou je vous y récupère, à n’importe quelle heure.",
			},
		],
		places: [
			"Centre-ville et cours Mirabeau",
			"Gare d’Aix-en-Provence TGV",
			"Pôle d’activités d’Aix-les-Milles",
			"Aéroport Marseille Provence",
		],
		travel: "Avignon → Aix-en-Provence : environ 1 heure, selon la circulation.",
	},
	{
		slug: "vtc-marseille",
		department: "13",
		updated: "2026-12-30",
		faq: [
			{
				question: "À quelle heure partir d’Avignon pour une croisière à Marseille ?",
				answer:
					"Partez de l’heure limite d’embarquement écrite sur votre billet, puis enlevez 2 h 30 : 1 h 15 de route, le trafic à l’entrée de Marseille et le dépôt des bagages.",
			},
			{
				question: "Allez-vous au Vélodrome les soirs de match ?",
				answer:
					"Oui, aller et retour. Le quartier est bloqué après le match, on se retrouve donc à un point un peu plus éloigné, décidé à l’avance.",
			},
		],
		nearby: ["transfert-aeroport-marseille", "vtc-aix-en-provence", "vtc-aubagne", "vtc-la-ciotat-cassis", "vtc-vitrolles-marignane", "vtc-toulon"],
		alternate: "private-driver-marseille",
		name: "Marseille",
		title: "VTC Avignon Marseille : chauffeur privé",
		description:
			"VTC entre Avignon et Marseille : gare Saint-Charles, Vieux-Port, terminal de croisière, aéroport. Disponible 24h/24, prix fixé avant le départ.",
		h1: "Chauffeur privé VTC Avignon – Marseille",
		intro:
			"Gare Saint-Charles, Vieux-Port, rendez-vous pro ou départ en croisière : je vous conduis d’Avignon à Marseille, de porte à porte. Pas de correspondance, pas de place à chercher.",
		image: "/images/marseille.webp",
		imageAlt: "Vieux-Port de Marseille et Notre-Dame-de-la-Garde",
		sections: [
			{
				title: "Croisières au départ de Marseille",
				text: "Vous partez en croisière depuis Marseille ? Je vous dépose au terminal avec vos valises, et je peux venir vous chercher au retour.",
			},
			{
				title: "Gare Saint-Charles et centre-ville",
				text: "Un train à prendre, un match au Vélodrome ou un dîner sur le Vieux-Port : on y va directement, de jour comme de nuit.",
			},
		],
		places: [
			"Gare Marseille Saint-Charles",
			"Vieux-Port",
			"Terminal de croisière du port de Marseille",
			"Orange Vélodrome",
			"Aéroport Marseille Provence",
		],
		travel: "Avignon → Marseille centre : environ 1 h 15, selon la circulation.",
	},
	{
		slug: "vtc-nimes",
		department: "30",
		updated: "2026-12-30",
		faq: [
			{
				question: "Nîmes a deux gares, laquelle indiquer ?",
				answer:
					"Nîmes Centre est en ville. Nîmes Pont-du-Gard est à Manduel, à une quinzaine de kilomètres. Le nom exact est sur votre billet, recopiez-le dans le devis.",
			},
			{
				question: "Peut-on s’arrêter au Pont du Gard entre Avignon et Nîmes ?",
				answer:
					"Oui, le détour est court. Prévoyez au moins 1 h 30 sur place et signalez l’arrêt à la réservation.",
			},
		],
		nearby: ["vtc-uzes-pont-du-gard", "vtc-tarascon-beaucaire", "vtc-arles", "vtc-montpellier", "vtc-ales", "vtc-villeneuve-les-avignon"],
		alternate: "private-driver-nimes",
		name: "Nîmes",
		title: "VTC Nîmes : chauffeur privé depuis Avignon",
		description:
			"VTC entre Avignon et Nîmes : gare de Nîmes Centre, gare Nîmes Pont-du-Gard, aéroport de Nîmes-Garons, Arènes. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Nîmes",
		intro:
			"Nîmes est à moins d’une heure d’Avignon, et c’est un trajet que je fais souvent. Rendez-vous, train ou sortie, je vous y emmène en aller simple ou en aller-retour.",
		image: "/images/nimes.webp",
		imageAlt: "Arènes de Nîmes",
		sections: [
			{
				title: "Gares et aéroport de Nîmes",
				text: "Gare de Nîmes Centre, gare de Nîmes Pont-du-Gard ou aéroport de Nîmes-Garons : je vous dépose à l’heure, et au retour je vous attends si vous avez du retard, sans frais.",
			},
			{
				title: "Sorties et événements",
				text: "Un concert aux Arènes, la féria ou un dîner en ville : profitez de la soirée, je m’occupe du retour.",
			},
		],
		places: [
			"Gare de Nîmes Centre",
			"Gare de Nîmes Pont-du-Gard",
			"Aéroport de Nîmes-Garons",
			"Arènes de Nîmes",
			"Pont du Gard",
		],
		travel: "Avignon → Nîmes : environ 45 minutes, selon la circulation.",
	},
	{
		slug: "vtc-arles",
		department: "13",
		updated: "2026-12-30",
		faq: [
			{
				question: "Allez-vous jusqu’aux Saintes-Maries-de-la-Mer ?",
				answer:
					"Oui. Depuis Arles, il faut compter environ 45 minutes de plus à travers la Camargue. Pour le pèlerinage de mai, réservez longtemps à l’avance.",
			},
			{
				question: "Pouvez-vous venir à Saint-Martin-de-Crau ?",
				answer:
					"Oui, c’est à un quart d’heure d’Arles. Je peux vous y prendre pour une gare, un aéroport ou un rendez-vous à Avignon.",
			},
		],
		nearby: ["vtc-tarascon-beaucaire", "vtc-saint-remy-de-provence", "vtc-nimes", "vtc-salon-de-provence", "vtc-istres-miramas", "vtc-gare-tgv-avignon"],
		alternate: "private-driver-arles",
		name: "Arles",
		title: "VTC Arles : chauffeur privé depuis Avignon",
		description:
			"VTC entre Avignon et Arles : gare d’Arles, centre historique, Camargue, Rencontres de la photographie. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Arles",
		intro:
			"Les Arènes, le théâtre antique, les Rencontres de la photo ou une journée en Camargue : je vous emmène d’Avignon à Arles et je vous ramène quand ça vous arrange.",
		image: "/images/hero-car.webp",
		imageAlt: "Berline de chauffeur privé N-drive",
		sections: [
			{
				title: "Visites et escapades",
				text: "Visitez Arles et la Camargue sans penser à la route ni au parking. Je vous dépose en plein centre et je reviens vous chercher à l’heure prévue.",
			},
			{
				title: "Gare d’Arles et correspondances",
				text: "Besoin d’aller à la gare d’Arles, ou d’Arles à la gare d’Avignon TGV ? Réservez, je vous y emmène directement.",
			},
		],
		places: [
			"Centre historique d’Arles",
			"Gare d’Arles",
			"Arènes et théâtre antique",
			"Fondation LUMA",
			"Camargue",
		],
		travel: "Avignon → Arles : environ 40 minutes, selon la circulation.",
	},
	{
		slug: "vtc-montpellier",
		department: "34",
		updated: "2026-12-30",
		faq: [
			{
				question: "Montpellier Saint-Roch ou Sud de France ?",
				answer:
					"Saint-Roch est au centre-ville, Sud de France est au sud-est, près d’Odysseum. Beaucoup de TGV s’arrêtent dans une seule des deux : regardez bien votre billet.",
			},
			{
				question: "Allez-vous jusqu’à Sète ou Béziers ?",
				answer:
					"Oui, sur réservation. Sète est à environ 1 h 35 d’Avignon et Béziers à un peu moins de 2 h.",
			},
		],
		nearby: ["vtc-nimes", "transfert-aeroport-avignon", "vtc-arles", "vtc-ales", "vtc-uzes-pont-du-gard"],
		alternate: "private-driver-montpellier",
		name: "Montpellier",
		title: "VTC Montpellier : chauffeur privé depuis Avignon",
		description:
			"VTC entre Avignon et Montpellier : gare Saint-Roch, gare Sud de France, aéroport Montpellier Méditerranée. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Montpellier",
		intro:
			"Un avion à Montpellier, un train à Sud de France ou un rendez-vous pro ? Je vous conduis d’Avignon à Montpellier, sans détour.",
		image: "/images/montpellier.webp",
		imageAlt: "Place de la Comédie à Montpellier",
		sections: [
			{
				title: "Aéroport Montpellier Méditerranée",
				text: "Je vous dépose au terminal à l’heure. Au retour, je vous attends, même si votre vol a du retard, sans frais en plus.",
			},
			{
				title: "Gares de Montpellier",
				text: "Gare Saint-Roch en centre-ville ou gare Sud de France : je vous y emmène directement, avec vos bagages.",
			},
		],
		places: [
			"Gare Montpellier Saint-Roch",
			"Gare Montpellier Sud de France",
			"Aéroport Montpellier Méditerranée",
			"Place de la Comédie",
			"Odysseum",
		],
		travel: "Avignon → Montpellier : environ 1 h 10, selon la circulation.",
	},
];

export const DESTINATIONS: Destination[] = [...DESTINATIONS_MAIN, ...DESTINATIONS_PROVENCE];

// Pages anglaises, servies sous /en/…
export const DESTINATIONS_EN: Destination[] = [
	{
		slug: "private-driver-avignon",
		alternate: "vtc-avignon",
		name: "Avignon",
		title: "Private Driver in Avignon, Available 24/7",
		description:
			"Your private driver in Avignon, day and night: city centre, TGV station, airports, Le Pontet, Villeneuve-lès-Avignon. Free quote, quick reply.",
		h1: "Private Driver in Avignon",
		intro:
			"I live in Avignon and drive here every day. Whether you’re going across town or to a village nearby, I’ll take you there, day or night, with the price agreed before we leave.",
		image: "/images/avignon.webp",
		imageAlt: "Pont d’Avignon and the Palais des Papes at sunset",
		sections: [
			{
				title: "A local driver, available 24/7",
				text: "A business meeting, a night out, a ride home from dinner or a 4 a.m. start: I’ll pick you up wherever you are, inside the walls or outside. I know the little streets of the old town well.",
			},
			{
				title: "Stations, airports and nearby cities",
				text: "From Avignon, I’ll drop you at the TGV station, Avignon Centre station, Avignon-Provence airport or Marseille airport. I also go to Aix-en-Provence, Nîmes, Arles and Montpellier.",
			},
			{
				title: "During the Avignon Festival",
				text: "In July, driving and parking in town quickly becomes a headache. Book me for your shows and evenings: I’ll drop you as close as I can and pick you up at the time we agreed.",
			},
		],
		places: [
			"Historic centre (inside the walls)",
			"Avignon Centre station",
			"Avignon TGV station",
			"Avignon-Provence airport",
			"Le Pontet",
			"Villeneuve-lès-Avignon",
			"Montfavet",
			"Les Angles",
		],
	},
	{
		slug: "avignon-tgv-station-transfer",
		alternate: "vtc-gare-tgv-avignon",
		name: "Avignon TGV station",
		title: "Avignon TGV Station Transfer: Your Driver Meets Your Train",
		description:
			"A private driver waiting for you at Avignon TGV station when your train gets in. Running late? I wait at no extra cost. Rides to Avignon and all over Provence.",
		h1: "Private Driver at Avignon TGV Station",
		intro:
			"Avignon TGV station is a few kilometres south of the city centre. When you get off the train, I’m there. We load your bags and head straight to your home or hotel.",
		image: "/images/hero-car.webp",
		imageAlt: "N-drive private driver sedan",
		sections: [
			{
				title: "Train late? No extra charge",
				text: "I keep an eye on your train. If it’s late, I wait for you at no extra cost. No hunting for a taxi, no queue outside the station.",
			},
			{
				title: "To the city centre and across Provence",
				text: "From the TGV station, I’ll take you to central Avignon, Le Pontet or Villeneuve-lès-Avignon, and also to Arles, Nîmes, Aix-en-Provence or the villages of the Luberon and Vaucluse.",
			},
			{
				title: "For your departures too",
				text: "Early train? Book the day before: I’ll pick you up at home or at your hotel and drop you outside the station with time to spare.",
			},
		],
		places: [
			"Avignon TGV station",
			"Avignon Centre station",
			"Avignon city centre",
			"Hotels in Greater Avignon",
			"Le Pontet",
			"Villeneuve-lès-Avignon",
		],
		travel: "TGV station → central Avignon: about 10 to 15 minutes, depending on traffic.",
	},
	{
		slug: "marseille-airport-transfer",
		alternate: "transfert-aeroport-marseille",
		name: "Marseille Provence Airport",
		title: "Marseille Airport Transfer from Avignon by Private Driver",
		description:
			"Private driver between Avignon and Marseille Provence Airport (Marignane). I track your flight and wait if it’s delayed, at no extra cost. Free quote.",
		h1: "Private Transfer Avignon – Marseille Provence Airport",
		intro:
			"Flying from Marseille? I’ll drive you from Avignon to the terminal and pick you up when you get back. No long-stay parking to pay for, no shuttle with changes.",
		image: "/images/aeroport.webp",
		imageAlt: "Airport terminal with a plane taking off",
		sections: [
			{
				title: "No rushing",
				text: "I set the pick-up time around your flight and the traffic, so you get to Terminal 1 or 2 early. A 6 a.m. flight? No problem, I work 24/7.",
			},
			{
				title: "When you land, I’m waiting",
				text: "I track your flight. If it’s late, I wait at no extra cost and meet you at arrivals to load your bags.",
			},
			{
				title: "Families and pets welcome",
				text: "I have a child seat and pets are welcome. Just mention it in your quote request.",
			},
		],
		places: [
			"Marseille Provence Airport – Terminal 1",
			"Marseille Provence Airport – Terminal 2",
			"Avignon and surroundings",
			"Avignon TGV station",
			"Aix-en-Provence",
		],
		travel: "Avignon → Marseille Provence Airport: about 1 hour, depending on traffic.",
	},
	{
		slug: "private-driver-aix-en-provence",
		alternate: "vtc-aix-en-provence",
		name: "Aix-en-Provence",
		title: "Private Driver Avignon – Aix-en-Provence",
		description:
			"Private driver between Avignon and Aix-en-Provence: Aix TGV station, city centre, business meetings or evenings out. Available 24/7, free quote.",
		h1: "Private Driver Avignon – Aix-en-Provence",
		intro:
			"A business meeting, a train at Aix TGV or dinner on the Cours Mirabeau? I’ll take you from Avignon to Aix-en-Provence and bring you back whenever you like.",
		image: "/images/aix.webp",
		imageAlt: "Cours Mirabeau and the Rotonde fountain in Aix-en-Provence",
		sections: [
			{
				title: "Business trips",
				text: "You can work or take calls in peace on the way. I’ll drop you right at your meeting, in a business park or in town, and bring you back at the time we agreed.",
			},
			{
				title: "Aix-en-Provence TGV station",
				text: "Aix TGV station sits on the Arbois plateau, about fifteen kilometres from the centre. I’ll drop you off or pick you up there, at any hour.",
			},
		],
		places: [
			"City centre and Cours Mirabeau",
			"Aix-en-Provence TGV station",
			"Aix-les-Milles business park",
			"Marseille Provence Airport",
		],
		travel: "Avignon → Aix-en-Provence: about 1 hour, depending on traffic.",
	},
	{
		slug: "private-driver-marseille",
		alternate: "vtc-marseille",
		name: "Marseille",
		title: "Private Driver Avignon – Marseille",
		description:
			"Private driver between Avignon and Marseille: Saint-Charles station, Old Port, cruise terminal, airport. Available 24/7, price agreed before we leave.",
		h1: "Private Driver Avignon – Marseille",
		intro:
			"Saint-Charles station, the Old Port, a business meeting or a cruise: I’ll drive you from Avignon to Marseille, door to door. No changes, no parking space to find.",
		image: "/images/marseille.webp",
		imageAlt: "Marseille Old Port and Notre-Dame-de-la-Garde",
		sections: [
			{
				title: "Cruises departing from Marseille",
				text: "Leaving on a cruise from Marseille? I’ll drop you at the terminal with your bags, and I can pick you up when you’re back.",
			},
			{
				title: "Saint-Charles station and the city centre",
				text: "A train to catch, a match at the Vélodrome or dinner at the Old Port: we go straight there, day or night.",
			},
		],
		places: [
			"Marseille Saint-Charles station",
			"Old Port (Vieux-Port)",
			"Marseille cruise terminal",
			"Orange Vélodrome",
			"Marseille Provence Airport",
		],
		travel: "Avignon → central Marseille: about 1 hour 15 minutes, depending on traffic.",
	},
	{
		slug: "private-driver-nimes",
		alternate: "vtc-nimes",
		name: "Nîmes",
		title: "Private Driver Avignon – Nîmes",
		description:
			"Private driver between Avignon and Nîmes: Nîmes Centre station, Nîmes Pont-du-Gard station, Nîmes-Garons airport, the Arena. Available 24/7, free quote.",
		h1: "Private Driver Avignon – Nîmes",
		intro:
			"Nîmes is under an hour from Avignon, and it’s a trip I do often. Meeting, train or day out, I’ll take you there one way or return.",
		image: "/images/nimes.webp",
		imageAlt: "The Roman arena of Nîmes",
		sections: [
			{
				title: "Nîmes stations and airport",
				text: "Nîmes Centre station, Nîmes Pont-du-Gard station or Nîmes-Garons airport: I’ll get you there on time, and on the way back I wait if you’re delayed, at no extra cost.",
			},
			{
				title: "Outings and events",
				text: "A concert at the Arena, the feria or dinner in town: enjoy your evening, I’ll handle the ride home.",
			},
		],
		places: [
			"Nîmes Centre station",
			"Nîmes Pont-du-Gard station",
			"Nîmes-Garons airport",
			"Arena of Nîmes",
			"Pont du Gard",
		],
		travel: "Avignon → Nîmes: about 45 minutes, depending on traffic.",
	},
	{
		slug: "private-driver-arles",
		alternate: "vtc-arles",
		name: "Arles",
		title: "Private Driver Avignon – Arles",
		description:
			"Private driver between Avignon and Arles: Arles station, historic centre, the Camargue, Les Rencontres photography festival. Available 24/7, free quote.",
		h1: "Private Driver Avignon – Arles",
		intro:
			"The Roman arena, the ancient theatre, Les Rencontres d’Arles or a day in the Camargue: I’ll take you from Avignon to Arles and bring you back whenever suits you.",
		image: "/images/hero-car.webp",
		imageAlt: "N-drive private driver sedan",
		sections: [
			{
				title: "Sightseeing and day trips",
				text: "See Arles and the Camargue without thinking about the road or parking. I’ll drop you in the centre and come back for you at the time we agreed.",
			},
			{
				title: "Arles station and connections",
				text: "Need to get to Arles station, or from Arles to Avignon TGV station? Book a ride and I’ll take you straight there.",
			},
		],
		places: [
			"Historic centre of Arles",
			"Arles station",
			"Roman arena and ancient theatre",
			"LUMA Arles",
			"The Camargue",
		],
		travel: "Avignon → Arles: about 40 minutes, depending on traffic.",
	},
	{
		slug: "private-driver-montpellier",
		alternate: "vtc-montpellier",
		name: "Montpellier",
		title: "Private Driver Avignon – Montpellier",
		description:
			"Private driver between Avignon and Montpellier: Saint-Roch station, Montpellier Sud de France station, Montpellier Méditerranée airport. Available 24/7, free quote.",
		h1: "Private Driver Avignon – Montpellier",
		intro:
			"A flight from Montpellier, a train at Sud de France or a business meeting? I’ll drive you from Avignon to Montpellier, no detours.",
		image: "/images/montpellier.webp",
		imageAlt: "Place de la Comédie in Montpellier",
		sections: [
			{
				title: "Montpellier Méditerranée Airport",
				text: "I’ll drop you at the terminal on time. When you come back, I wait for you even if your flight is late, at no extra cost.",
			},
			{
				title: "Montpellier stations",
				text: "Saint-Roch station in the city centre or Sud de France station: I’ll take you straight there, luggage and all.",
			},
		],
		places: [
			"Montpellier Saint-Roch station",
			"Montpellier Sud de France station",
			"Montpellier Méditerranée Airport",
			"Place de la Comédie",
			"Odysseum",
		],
		travel: "Avignon → Montpellier: about 1 hour 10 minutes, depending on traffic.",
	},
];

const BY_LOCALE: Record<Locale, Destination[]> = { fr: DESTINATIONS, en: DESTINATIONS_EN };

export function destinationPath(locale: Locale, slug: string) {
	return locale === "fr" ? `/${slug}` : `/${locale}/${slug}`;
}

export function getDestinations(locale: Locale) {
	return BY_LOCALE[locale].map((d) => ({ ...d, path: destinationPath(locale, d.slug) }));
}

export function getDestination(slug: string, locale: Locale = "fr") {
	return BY_LOCALE[locale].find((d) => d.slug === slug);
}

import type { Locale } from "@/lib/i18n";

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
};

export const DESTINATIONS: Destination[] = [
	{
		slug: "vtc-avignon",
		alternate: "private-driver-avignon",
		name: "Avignon",
		title: "VTC Avignon : chauffeur privé 24h/24",
		description:
			"Chauffeur privé VTC à Avignon 24h/24 et 7j/7 : centre-ville, gare TGV, aéroport, Le Pontet, Villeneuve-lès-Avignon. Devis gratuit et rappel rapide.",
		h1: "Chauffeur privé VTC à Avignon",
		intro:
			"Basé à Avignon, N-drive vous conduit partout dans la ville et ses environs, de jour comme de nuit. Un chauffeur qui connaît chaque rue de la cité des Papes, un véhicule propre et confortable, et un prix annoncé avant le départ.",
		image: "/images/avignon.webp",
		imageAlt: "Pont d’Avignon et palais des Papes au coucher du soleil",
		sections: [
			{
				title: "Un chauffeur local, disponible 24h/24",
				text: "Rendez-vous professionnel, soirée en ville, retour de restaurant ou départ très matinal : Zakaria vous prend en charge à l’adresse de votre choix, intra-muros comme en périphérie. Les rues étroites du centre historique n’ont pas de secret pour lui.",
			},
			{
				title: "Gares, aéroports et villes de la région",
				text: "Depuis Avignon, N-drive assure vos transferts vers la gare TGV, la gare centre, l’aéroport Avignon-Provence et l’aéroport Marseille Provence, ainsi que vers Aix-en-Provence, Nîmes, Arles ou Montpellier.",
			},
			{
				title: "Pendant le Festival d’Avignon",
				text: "En juillet, circuler et se garer en ville devient compliqué. Réservez votre chauffeur pour vos représentations et vos soirées : vous êtes déposé au plus près et récupéré à l’heure convenue.",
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
		alternate: "avignon-tgv-station-transfer",
		name: "Gare TGV d’Avignon",
		title: "VTC gare TGV Avignon : chauffeur à l’arrivée de votre train",
		description:
			"Chauffeur privé VTC à la gare d’Avignon TGV : prise en charge à l’arrivée du train, attente gratuite en cas de retard, transferts vers Avignon et toute la région.",
		h1: "VTC à la gare TGV d’Avignon",
		intro:
			"La gare d’Avignon TGV se trouve à quelques kilomètres au sud du centre-ville, à Courtine. À la descente du train, votre chauffeur N-drive vous attend et vous conduit directement à destination, avec vos bagages.",
		image: "/images/hero-car.webp",
		imageAlt: "Berline de chauffeur privé N-drive",
		sections: [
			{
				title: "Votre train a du retard ? Aucun frais",
				text: "Votre chauffeur suit l’heure d’arrivée de votre train et vous attend sans supplément en cas de retard. Plus besoin de chercher un taxi ou de faire la queue à la sortie de la gare.",
			},
			{
				title: "Vers le centre-ville et toute la région",
				text: "Depuis la gare TGV, N-drive vous emmène dans le centre d’Avignon, au Pontet, à Villeneuve-lès-Avignon, mais aussi vers Arles, Nîmes, Aix-en-Provence ou les villages du Vaucluse.",
			},
			{
				title: "Pour vos départs aussi",
				text: "Vous prenez un train tôt le matin ? Réservez la veille : votre chauffeur vient vous chercher à domicile ou à l’hôtel et vous dépose devant la gare, à l’heure.",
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
		alternate: "marseille-airport-transfer",
		name: "Aéroport Marseille Provence",
		title: "Transfert aéroport Marseille depuis Avignon en VTC",
		description:
			"Transfert VTC entre Avignon et l’aéroport Marseille Provence (Marignane) : chauffeur ponctuel, suivi de votre vol, attente gratuite en cas de retard. Devis gratuit.",
		h1: "Transfert VTC Avignon – Aéroport Marseille Provence",
		intro:
			"Pour prendre l’avion à Marseille Provence sans stress, N-drive vous conduit d’Avignon jusqu’au terminal, et vient vous chercher à votre retour. Fini le parking longue durée et les navettes avec correspondance.",
		image: "/images/aeroport.webp",
		imageAlt: "Terminal d’aéroport avec un avion au décollage",
		sections: [
			{
				title: "Un départ à l’heure, sans stress",
				text: "Votre chauffeur fixe l’heure de prise en charge en fonction de votre vol et de la circulation, pour vous déposer en avance au terminal 1 ou au terminal 2. Vols très matinaux compris : le service fonctionne 24h/24.",
			},
			{
				title: "Au retour, votre chauffeur vous attend",
				text: "Il suit l’arrivée de votre vol. En cas de retard, il patiente sans frais supplémentaires et vous accueille à la sortie, prêt à charger vos bagages.",
			},
			{
				title: "Familles et animaux bienvenus",
				text: "Un siège enfant est disponible et les animaux sont acceptés : précisez-le simplement lors de votre demande de devis.",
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
		alternate: "private-driver-aix-en-provence",
		name: "Aix-en-Provence",
		title: "VTC Aix-en-Provence : chauffeur privé depuis Avignon",
		description:
			"Chauffeur privé VTC entre Avignon et Aix-en-Provence : gare Aix TGV, centre-ville, trajets professionnels et soirées. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Aix-en-Provence",
		intro:
			"Rendez-vous d’affaires, train à la gare d’Aix TGV ou soirée sur le cours Mirabeau : N-drive relie Avignon et Aix-en-Provence en toute sérénité, avec un chauffeur ponctuel et discret.",
		image: "/images/aix.webp",
		imageAlt: "Cours Mirabeau et fontaine de la Rotonde à Aix-en-Provence",
		sections: [
			{
				title: "Trajets professionnels",
				text: "Travaillez ou passez vos appels pendant le trajet. Votre chauffeur vous dépose devant votre rendez-vous, au pôle d’activités ou en centre-ville, et vous ramène à l’heure convenue.",
			},
			{
				title: "Gare d’Aix-en-Provence TGV",
				text: "La gare TGV d’Aix, sur le plateau de l’Arbois, est à une quinzaine de kilomètres du centre. Votre chauffeur vous y dépose ou vous y récupère, quelle que soit l’heure.",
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
		alternate: "private-driver-marseille",
		name: "Marseille",
		title: "VTC Avignon Marseille : chauffeur privé",
		description:
			"Trajet en VTC entre Avignon et Marseille : gare Saint-Charles, Vieux-Port, terminal de croisière, aéroport. Chauffeur privé 24h/24, prix annoncé à l’avance.",
		h1: "Chauffeur privé VTC Avignon – Marseille",
		intro:
			"Gare Saint-Charles, Vieux-Port, rendez-vous professionnel ou embarquement au terminal de croisière : N-drive vous conduit d’Avignon à Marseille, porte à porte, sans changement ni stationnement à chercher.",
		image: "/images/marseille.webp",
		imageAlt: "Vieux-Port de Marseille et Notre-Dame-de-la-Garde",
		sections: [
			{
				title: "Croisières au départ de Marseille",
				text: "Vous embarquez au port de Marseille ? Votre chauffeur vous dépose au terminal de croisière avec vos valises, et peut venir vous chercher à votre retour.",
			},
			{
				title: "Gare Saint-Charles et centre-ville",
				text: "Correspondance en train, match au Vélodrome ou dîner sur le Vieux-Port : un trajet direct et confortable, de jour comme de nuit.",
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
		alternate: "private-driver-nimes",
		name: "Nîmes",
		title: "VTC Nîmes : chauffeur privé depuis Avignon",
		description:
			"Chauffeur privé VTC entre Avignon et Nîmes : gare de Nîmes Centre, gare Nîmes Pont-du-Gard, aéroport Nîmes-Garons, Arènes. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Nîmes",
		intro:
			"À moins d’une heure d’Avignon, Nîmes est une destination que nos clients demandent souvent. N-drive vous y conduit pour vos rendez-vous, vos trains et vos sorties, en aller simple ou aller-retour.",
		image: "/images/nimes.webp",
		imageAlt: "Arènes de Nîmes",
		sections: [
			{
				title: "Gares et aéroport de Nîmes",
				text: "Gare de Nîmes Centre, gare de Nîmes Pont-du-Gard ou aéroport de Nîmes-Garons : votre chauffeur vous dépose à l’heure et vous attend en cas de retard, sans frais.",
			},
			{
				title: "Sorties et événements",
				text: "Spectacle aux Arènes, féria ou dîner en ville : profitez de votre soirée, votre chauffeur s’occupe du retour.",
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
		alternate: "private-driver-arles",
		name: "Arles",
		title: "VTC Arles : chauffeur privé depuis Avignon",
		description:
			"Chauffeur privé VTC entre Avignon et Arles : gare d’Arles, centre historique, Camargue, Rencontres de la photographie. Disponible 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Arles",
		intro:
			"Arènes, théâtre antique, Rencontres de la photographie ou porte d’entrée de la Camargue : N-drive vous emmène d’Avignon à Arles, et vous ramène à l’heure qui vous convient.",
		image: "/images/hero-car.webp",
		imageAlt: "Berline de chauffeur privé N-drive",
		sections: [
			{
				title: "Visites et escapades",
				text: "Découvrez Arles et la Camargue sans vous soucier de la route ni du stationnement. Votre chauffeur vous dépose au cœur de la ville et revient vous chercher à l’heure convenue.",
			},
			{
				title: "Gare d’Arles et correspondances",
				text: "Pour rejoindre la gare d’Arles, ou la gare d’Avignon TGV depuis Arles, réservez un trajet direct, sans attente.",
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
		alternate: "private-driver-montpellier",
		name: "Montpellier",
		title: "VTC Montpellier : chauffeur privé depuis Avignon",
		description:
			"Trajet en VTC entre Avignon et Montpellier : gare Saint-Roch, gare Montpellier Sud de France, aéroport Montpellier Méditerranée. Chauffeur privé 24h/24, devis gratuit.",
		h1: "Chauffeur privé VTC Avignon – Montpellier",
		intro:
			"Vol au départ de Montpellier, train à Sud de France ou rendez-vous professionnel : N-drive relie Avignon et Montpellier en un trajet direct et confortable.",
		image: "/images/montpellier.webp",
		imageAlt: "Place de la Comédie à Montpellier",
		sections: [
			{
				title: "Aéroport Montpellier Méditerranée",
				text: "Votre chauffeur vous dépose au terminal à l’heure, et vous attend au retour même si votre vol est retardé, sans frais supplémentaires.",
			},
			{
				title: "Gares de Montpellier",
				text: "Gare Saint-Roch en centre-ville ou gare Montpellier Sud de France : un transfert direct, sans changement, avec vos bagages.",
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

// Pages anglaises, servies sous /en/…
export const DESTINATIONS_EN: Destination[] = [
	{
		slug: "private-driver-avignon",
		alternate: "vtc-avignon",
		name: "Avignon",
		title: "Private Driver in Avignon, Available 24/7",
		description:
			"Private driver in Avignon, 24/7: city centre, TGV station, airports, Le Pontet, Villeneuve-lès-Avignon. Free quote and quick call-back.",
		h1: "Private Driver in Avignon",
		intro:
			"Based in Avignon, N-drive drives you anywhere in the city and the surrounding area, day and night. A local driver who knows every street of the City of Popes, a clean and comfortable car, and a price confirmed before you set off.",
		image: "/images/avignon.webp",
		imageAlt: "Pont d’Avignon and the Palais des Papes at sunset",
		sections: [
			{
				title: "A local driver, available around the clock",
				text: "Business meeting, evening out, dinner or a very early departure: Zakaria picks you up at the address of your choice, inside the city walls or in the outskirts. The narrow streets of the historic centre hold no secrets for him.",
			},
			{
				title: "Stations, airports and nearby cities",
				text: "From Avignon, N-drive takes you to the TGV station, Avignon Centre station, Avignon-Provence airport and Marseille Provence airport, as well as Aix-en-Provence, Nîmes, Arles and Montpellier.",
			},
			{
				title: "During the Avignon Festival",
				text: "In July, driving and parking in town gets difficult. Book your driver for your shows and evenings: you are dropped off as close as possible and picked up at the agreed time.",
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
			"Private driver at Avignon TGV station: pick-up when your train arrives, free waiting if it is delayed, transfers to Avignon city centre and across Provence.",
		h1: "Private Driver at Avignon TGV Station",
		intro:
			"Avignon TGV station lies a few kilometres south of the city centre. When you step off the train, your N-drive driver is waiting and takes you straight to your destination, luggage included.",
		image: "/images/hero-car.webp",
		imageAlt: "N-drive private driver sedan",
		sections: [
			{
				title: "Train running late? No extra charge",
				text: "Your driver follows your train’s arrival time and waits for you at no extra cost if it is delayed. No need to look for a taxi or queue outside the station.",
			},
			{
				title: "To the city centre and across Provence",
				text: "From the TGV station, N-drive takes you to central Avignon, Le Pontet or Villeneuve-lès-Avignon, but also to Arles, Nîmes, Aix-en-Provence or the villages of the Luberon and Vaucluse.",
			},
			{
				title: "For your departures too",
				text: "Catching an early train? Book the day before: your driver picks you up at your home or hotel and drops you off in front of the station, on time.",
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
			"Private transfer between Avignon and Marseille Provence Airport (Marignane): punctual driver, flight tracking, free waiting if your flight is delayed. Free quote.",
		h1: "Private Transfer Avignon – Marseille Provence Airport",
		intro:
			"Catch your flight at Marseille Provence without the stress: N-drive drives you from Avignon to the terminal and picks you up when you come back. No long-stay parking, no shuttle with connections.",
		image: "/images/aeroport.webp",
		imageAlt: "Airport terminal with a plane taking off",
		sections: [
			{
				title: "On time, stress-free",
				text: "Your driver sets the pick-up time based on your flight and the traffic, so you arrive early at Terminal 1 or Terminal 2. Very early flights included: the service runs 24/7.",
			},
			{
				title: "On your return, your driver is waiting",
				text: "Your driver tracks your flight. If it is delayed, they wait at no extra cost and meet you at arrivals, ready to load your luggage.",
			},
			{
				title: "Families and pets welcome",
				text: "A child seat is available and pets are welcome: just mention it in your quote request.",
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
			"Private driver between Avignon and Aix-en-Provence: Aix TGV station, city centre, business trips and evenings out. Available 24/7, free quote.",
		h1: "Private Driver Avignon – Aix-en-Provence",
		intro:
			"Business meeting, a train at Aix TGV station or an evening on the Cours Mirabeau: N-drive connects Avignon and Aix-en-Provence in complete peace of mind, with a punctual and discreet driver.",
		image: "/images/aix.webp",
		imageAlt: "Cours Mirabeau and the Rotonde fountain in Aix-en-Provence",
		sections: [
			{
				title: "Business trips",
				text: "Work or take your calls during the ride. Your driver drops you off right at your meeting, in a business park or in the city centre, and brings you back at the agreed time.",
			},
			{
				title: "Aix-en-Provence TGV station",
				text: "Aix TGV station, on the Arbois plateau, is about fifteen kilometres from the city centre. Your driver drops you off or picks you up there, whatever the time.",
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
			"Private driver between Avignon and Marseille: Saint-Charles station, Old Port, cruise terminal, airport. Available 24/7, price confirmed in advance.",
		h1: "Private Driver Avignon – Marseille",
		intro:
			"Saint-Charles station, the Old Port, a business meeting or boarding at the cruise terminal: N-drive drives you from Avignon to Marseille, door to door, with no changes and no parking to find.",
		image: "/images/marseille.webp",
		imageAlt: "Marseille Old Port and Notre-Dame-de-la-Garde",
		sections: [
			{
				title: "Cruises departing from Marseille",
				text: "Boarding a cruise in Marseille? Your driver drops you off at the cruise terminal with your luggage, and can pick you up when you return.",
			},
			{
				title: "Saint-Charles station and the city centre",
				text: "A train connection, a match at the Vélodrome or dinner at the Old Port: a direct and comfortable ride, day or night.",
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
			"Less than an hour from Avignon, Nîmes is a destination our clients often ask for. N-drive takes you there for your meetings, trains and outings, one way or return.",
		image: "/images/nimes.webp",
		imageAlt: "The Roman arena of Nîmes",
		sections: [
			{
				title: "Nîmes stations and airport",
				text: "Nîmes Centre station, Nîmes Pont-du-Gard station or Nîmes-Garons airport: your driver drops you off on time and waits for you at no extra cost if you are delayed.",
			},
			{
				title: "Outings and events",
				text: "A show at the Arena, the feria or dinner in town: enjoy your evening, your driver takes care of the ride home.",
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
			"Roman arena, ancient theatre, Les Rencontres d’Arles or the gateway to the Camargue: N-drive takes you from Avignon to Arles and brings you back whenever suits you.",
		image: "/images/hero-car.webp",
		imageAlt: "N-drive private driver sedan",
		sections: [
			{
				title: "Sightseeing and day trips",
				text: "Discover Arles and the Camargue without worrying about the road or parking. Your driver drops you off in the heart of the town and comes back for you at the agreed time.",
			},
			{
				title: "Arles station and connections",
				text: "To reach Arles station, or Avignon TGV station from Arles, book a direct ride with no waiting.",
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
			"A flight from Montpellier, a train at Sud de France or a business meeting: N-drive connects Avignon and Montpellier with a direct and comfortable ride.",
		image: "/images/montpellier.webp",
		imageAlt: "Place de la Comédie in Montpellier",
		sections: [
			{
				title: "Montpellier Méditerranée Airport",
				text: "Your driver drops you off at the terminal on time, and waits for you on your return even if your flight is delayed, at no extra cost.",
			},
			{
				title: "Montpellier stations",
				text: "Saint-Roch station in the city centre or Montpellier Sud de France station: a direct transfer, no changes, with your luggage.",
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

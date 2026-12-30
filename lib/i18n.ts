export type Locale = "fr" | "en";

/** Racine du site pour chaque langue : le français reste à la racine (URL déjà indexées) */
export const HOME_PATH: Record<Locale, string> = { fr: "/", en: "/en" };

/** Lien vers une section de la page d’accueil, utilisable depuis n’importe quelle page */
export function anchorHref(locale: Locale, anchor: string) {
	return `${locale === "fr" ? "/" : HOME_PATH[locale]}#${anchor}`;
}

const fr = {
	nav: {
		items: [
			{ label: "Accueil", anchor: "accueil" },
			{ label: "Devis", anchor: "devis" },
			{ label: "Pourquoi N-drive", anchor: "priorite" },
			{ label: "Destinations", anchor: "destinations" },
			{ label: "Avis", anchor: "avis" },
			{ label: "FAQ", anchor: "faq" },
			{ label: "Contact", anchor: "contact" },
		],
		mainLabel: "Navigation principale",
		mobileLabel: "Navigation mobile",
		openMenu: "Ouvrir le menu",
		closeMenu: "Fermer le menu",
		switchTo: "EN",
		switchLabel: "English version",
	},
	hero: {
		badge: "Disponible 24h/24 · 7j/7",
		titleStart: "Chauffeur privé VTC",
		titleHighlight: "à Avignon",
		text: "Moi, c’est Zakaria. Je vous emmène à l’aéroport, à la gare TGV ou n’importe où en Provence, de jour comme de nuit. Vous réservez, je suis là à l’heure !",
		cta: "Demander un devis",
		imageAlt: "Berline noire N-drive garée en ville, de nuit",
		stats: [
			{ label: "et gares TGV", value: "Aéroports" },
			{ label: "Devis", value: "Gratuit" },
			{ label: "Avis Google", value: "5,0/5" },
		],
	},
	quote: {
		eyebrow: "Devis gratuit",
		title: "Un VTC à Avignon qui arrive à l’heure",
		text: "Dites-moi d’où vous partez, où vous allez et à quelle heure. Je vous rappelle avec un prix, et le jour venu je vous attends au point de départ, à l’heure. La voiture est propre et confortable, vous n’avez plus qu’à monter.",
		features: [
			"Aéroports et gares",
			"Trajets pro ou perso",
			"Voiture propre et confortable",
			"Siège enfant, animaux acceptés",
		],
		formTitleStart: "Demander un devis pour votre",
		formTitleHighlight: "trajet",
		successTitle: "C’est envoyé !",
		successText:
			"Merci ! Je regarde votre demande et je vous recontacte vite pour confirmer.",
		newRequest: "Envoyer une autre demande",
		fields: {
			name: { label: "Nom", placeholder: "Votre nom" },
			email: { label: "Email", placeholder: "vous@email.com" },
			phone: { label: "Téléphone", placeholder: "06 12 34 56 78" },
			from: { label: "Départ", placeholder: "Avignon…" },
			to: { label: "Arrivée", placeholder: "Aéroport Marseille…" },
			date: { label: "Date et heure" },
			message: {
				label: "Message",
				optional: "(facultatif)",
				placeholder: "Nombre de passagers, valises, numéro de vol…",
			},
		},
		submit: "Demander un devis",
		sending: "Envoi…",
		privacyNote: "Vos coordonnées servent uniquement à vous répondre.",
		privacyLink: "En savoir plus",
		errors: {
			invalidEmail: "Cet email ne semble pas valide",
			invalidPhone: "Ce numéro ne semble pas valide",
			sameAddress: "Le départ et l’arrivée sont identiques",
			pastDate: "Choisissez une date à venir",
			network:
				"L’envoi n’a pas fonctionné. Réessayez, ou appelez-moi directement au 07 67 60 32 84.",
		},
	},
	strengths: {
		eyebrow: "Pourquoi N-drive",
		title: "Ce qui change avec un chauffeur privé",
		text: "Pas de file d’attente au taxi, pas de course annulée au dernier moment. Vous réservez, je confirme, et je suis là.",
		items: [
			{
				title: "À l’heure, toujours",
				text: "Je suis l’arrivée de votre vol ou de votre train. S’il a du retard, je vous attends, et ça ne vous coûte rien de plus.",
			},
			{
				title: "Une voiture soignée",
				text: "Une berline propre et entretenue, avec de la place pour les valises. On voyage bien, même sur un long trajet.",
			},
			{
				title: "Une conduite tranquille",
				text: "Je conduis en douceur et je connais les routes de la région par cœur. Vous pouvez vous reposer ou travailler.",
			},
			{
				title: "Selon vos besoins",
				text: "Siège enfant, animal, arrêt en route, adresse difficile à trouver : dites-le-moi en réservant, je m’organise.",
			},
			{
				title: "Partout en Provence",
				text: "Aéroports, gares, mariages, soirées ou longs trajets : je vous emmène là où vous devez aller.",
			},
			{
				title: "Le prix avant de partir",
				text: "Vous recevez un devis clair avant de réserver. Le prix annoncé, c’est celui que vous payez.",
			},
		],
	},
	destinations: {
		eyebrow: "Destinations",
		title: "Les trajets VTC les plus demandés",
		text: "Cliquez sur une ville pour voir le détail du trajet. Votre destination n’y est pas ? Demandez-moi, je vais aussi ailleurs.",
		also: "Également :",
		linkPrefix: "VTC",
	},
	reviews: {
		eyebrow: "Avis clients",
		title: "Ce que disent mes clients",
		googleReviews: "avis Google",
		reviewSource: "Avis Google",
		seeAll: (count: number) => `Voir les ${count} avis sur Google`,
		starsLabel: "5 étoiles sur 5",
	},
	faq: {
		eyebrow: "Questions fréquentes",
		title: "Vos questions sur le VTC",
		items: [
			{
				question: "Comment réserver un VTC avec N-drive ?",
				answer:
					"Remplissez le formulaire de devis ou appelez-moi au +33 7 67 60 32 84. Je vous rappelle rapidement pour caler le trajet et vous donner le prix.",
			},
			{
				question: "Combien coûte une course ?",
				answer:
					"Ça dépend de la distance, de l’heure et de vos besoins, donc je fais un devis pour chaque trajet. Il est gratuit, et le prix est fixé avant de partir : pas de surprise à l’arrivée.",
			},
			{
				question: "Quels moyens de paiement acceptez-vous ?",
				answer: "Carte bancaire, espèces ou virement, comme vous préférez.",
			},
			{
				question: "Puis-je réserver une course à la dernière minute ?",
				answer:
					"Oui, si je suis libre et pas trop loin de vous. Dans ce cas, appelez-moi directement, c’est plus rapide. Pour un avion ou un train, réservez plutôt à l’avance, c’est plus sûr.",
			},
			{
				question: "Quelles villes desservez-vous ?",
				answer:
					"Je suis basé à Avignon et je roule dans tout le Vaucluse (Orange, Carpentras, Cavaillon, Apt…), les Bouches-du-Rhône, le Gard, le Var et jusqu’à Montpellier. La liste complète est sur la page des zones desservies.",
			},
			{
				question: "Que se passe-t-il si mon vol ou mon train a du retard ?",
				answer:
					"Rien de grave. Je suis l’heure d’arrivée de votre vol ou de votre train et je vous attends, sans frais en plus.",
			},
			{
				question: "Puis-je annuler ma réservation ?",
				answer:
					"Oui, gratuitement, si vous me prévenez au plus tard la veille.",
			},
			{
				question: "Voyagez-vous avec des enfants ou des animaux ?",
				answer:
					"Oui. J’ai un siège enfant et les animaux sont les bienvenus. Précisez-le simplement dans votre demande de devis.",
			},
		],
	},
	contact: {
		eyebrow: "Contact",
		title: "Un trajet à prévoir ? Appelez-moi, je réponds 24h/24",
		callNow: "Appeler maintenant",
		quote: "Demander un devis",
		zoneLabel: "Zone",
		zoneValue: "Avignon, 84000 · Provence-Alpes-Côte d’Azur",
		phoneLabel: "Téléphone",
		emailLabel: "Email",
		availabilityLabel: "Disponibilité",
		availabilityValue: "24h/24 · 7j/7",
	},
	film: {
		eyebrow: "Le film N-drive",
		title: "Une nuit en Provence.",
		text: "Mettez le son, on y va.",
		soundHint: "Avec le son, c’est mieux",
		marquee: ["NIGHT RIDE", "N-DRIVE", "AVIGNON", "PROVENCE"],
		chips: {
			music: "Musique originale",
			musicSub: "120 BPM · composée pour N-drive",
			place: "Avignon · 23:47",
			placeSub: "Je pars quand vous voulez",
			rating: "5,0 sur Google",
			ratingSub: "Notes de vrais clients",
			always: "24h/24 · 7j/7",
			alwaysSub: "Aéroports et gares",
		},
		cta: "Réserver mon trajet",
		ctaTransition: "Direction votre devis",
		play: "Lancer le film",
		replay: "Revoir le film",
		pause: "Mettre en pause",
		resume: "Reprendre",
		mute: "Couper le son",
		unmute: "Activer le son",
		canvasLabel:
			"Film d’animation N-drive : la nuit à Avignon, les villes desservies, la disponibilité 24h/24 et la note Google de 5,0.",
		scenes: {
			place: "AVIGNON · 23:47",
			intro: ["La nuit", "tombe."],
			hook: ["Votre", "chauffeur", "privé."],
			destLabel: "DESTINATIONS",
			cities: [
				"Avignon",
				"Gare TGV",
				"Aéroport Marseille",
				"Aix-en-Provence",
				"Nîmes",
				"Arles",
				"Montpellier",
				"Toute la Provence",
			],
			always: ["24h/24", "7j/7"],
			ratingValue: "5,0",
			ratingLabel: "AVIS GOOGLE",
			tagline: "CHAUFFEUR PRIVÉ VTC · AVIGNON",
			cta: "Devis gratuit",
			phone: "+33 7 67 60 32 84",
		},
	},
	destinationPage: {
		home: "Accueil",
		breadcrumbLabel: "Fil d’Ariane",
		cta: "Demander un devis gratuit",
		placesTitle: "Où je vous prends et vous dépose",
		quoteNote:
			"Le devis est gratuit, et vous connaissez le prix avant de monter.",
		othersTitle: "Les autres trajets",
		nearbyTitle: "Trajets proches",
		alsoServes: "Je viens aussi vous chercher à",
		faqEyebrow: "Bon à savoir",
		faqTitle: "Avant de réserver",
		zones: "Zones desservies",
		allZones: "Toutes les villes desservies",
		serviceType: "Chauffeur privé VTC",
		ogLocale: "fr_FR",
		ogImageAlt: "Berline de chauffeur privé N-drive",
	},
	footer: {
		tagline:
			"Chauffeur VTC à Avignon, disponible jour et nuit pour vos trajets vers l’aéroport, la gare ou partout en Provence. Devis gratuit, prix fixé à l’avance.",
		navTitle: "Navigation",
		destinationsTitle: "Destinations",
		contactTitle: "Contact",
		legal: "Mentions légales",
		privacy: "Confidentialité",
		rights: "Tous droits réservés.",
		bottom: "Chauffeur privé VTC · Provence-Alpes-Côte d’Azur",
	},
};

export type Dictionary = typeof fr;

const en: Dictionary = {
	nav: {
		items: [
			{ label: "Home", anchor: "accueil" },
			{ label: "Quote", anchor: "devis" },
			{ label: "Why N-drive", anchor: "priorite" },
			{ label: "Destinations", anchor: "destinations" },
			{ label: "Reviews", anchor: "avis" },
			{ label: "FAQ", anchor: "faq" },
			{ label: "Contact", anchor: "contact" },
		],
		mainLabel: "Main navigation",
		mobileLabel: "Mobile navigation",
		openMenu: "Open menu",
		closeMenu: "Close menu",
		switchTo: "FR",
		switchLabel: "Version française",
	},
	hero: {
		badge: "Available 24/7",
		titleStart: "Private driver",
		titleHighlight: "in Avignon",
		text: "I’m Zakaria. I’ll drive you to the airport, the TGV station or anywhere in Provence, day or night. You book, I’m there on time !",
		cta: "Get a free quote",
		imageAlt: "Black N-drive sedan parked in town at night",
		stats: [
			{ label: "and TGV stations", value: "Airports" },
			{ label: "Quote", value: "Free" },
			{ label: "Google reviews", value: "5.0/5" },
		],
	},
	quote: {
		eyebrow: "Free quote",
		title: "A private driver in Avignon who shows up on time",
		text: "Tell me where you’re starting from, where you’re going and when. I’ll get back to you with a price, and on the day I’ll be waiting at your pick-up point, on time. The car is clean and comfortable, all you have to do is get in.",
		features: [
			"Airports and stations",
			"Business or leisure",
			"Clean, comfortable car",
			"Child seat, pets welcome",
		],
		formTitleStart: "Request a quote for your",
		formTitleHighlight: "ride",
		successTitle: "Sent!",
		successText:
			"Thanks! I’ll look at your request and get back to you shortly to confirm.",
		newRequest: "Send another request",
		fields: {
			name: { label: "Name", placeholder: "Your name" },
			email: { label: "Email", placeholder: "you@email.com" },
			phone: { label: "Phone", placeholder: "+44 7700 900123" },
			from: { label: "Pick-up", placeholder: "Avignon…" },
			to: { label: "Drop-off", placeholder: "Marseille Airport…" },
			date: { label: "Date and time" },
			message: {
				label: "Message",
				optional: "(optional)",
				placeholder: "Passengers, luggage, flight number…",
			},
		},
		submit: "Request a quote",
		sending: "Sending…",
		privacyNote: "Your details are only used to reply to you.",
		privacyLink: "Privacy policy (in French)",
		errors: {
			invalidEmail: "This email doesn’t look right",
			invalidPhone: "This phone number doesn’t look right",
			sameAddress: "Pick-up and drop-off are the same",
			pastDate: "Please pick a date in the future",
			network:
				"Your request didn’t go through. Try again, or call me directly on +33 7 67 60 32 84.",
		},
	},
	strengths: {
		eyebrow: "Why N-drive",
		title: "What a private driver changes",
		text: "No taxi queue, no ride cancelled at the last minute. You book, I confirm, and I’m there.",
		items: [
			{
				title: "Always on time",
				text: "I keep an eye on your flight or train. If it’s late, I wait for you, and it costs you nothing extra.",
			},
			{
				title: "A well-kept car",
				text: "A clean, well-maintained sedan with room for your luggage. Comfortable, even on a long trip.",
			},
			{
				title: "Smooth driving",
				text: "I drive gently and know the roads around here by heart. You can rest or get some work done.",
			},
			{
				title: "Whatever you need",
				text: "Child seat, a pet, a stop on the way, an address that’s hard to find: just tell me when you book.",
			},
			{
				title: "All over Provence",
				text: "Airports, stations, weddings, evenings out or long trips: I’ll take you wherever you need to go.",
			},
			{
				title: "Price agreed upfront",
				text: "You get a clear quote before you book. The price I give you is the price you pay.",
			},
		],
	},
	destinations: {
		eyebrow: "Destinations",
		title: "Most requested trips",
		text: "Click a city to see the trip details. Not on the list? Just ask, I go to plenty of other places too.",
		also: "Also:",
		linkPrefix: "Private driver",
	},
	reviews: {
		eyebrow: "Reviews",
		title: "What my clients say",
		googleReviews: "Google reviews",
		reviewSource: "Google review",
		seeAll: (count: number) => `See all ${count} reviews on Google`,
		starsLabel: "5 out of 5 stars",
	},
	faq: {
		eyebrow: "FAQ",
		title: "Your questions, answered",
		items: [
			{
				question: "How do I book a ride with N-drive?",
				answer:
					"Fill in the quote form or call me on +33 7 67 60 32 84. I’ll get back to you quickly to sort out the trip and give you a price.",
			},
			{
				question: "How much does a ride cost?",
				answer:
					"It depends on the distance, the time and what you need, so I quote every trip. The quote is free and the price is fixed before we leave: no surprises at the end.",
			},
			{
				question: "Which payment methods do you accept?",
				answer: "Card, cash or bank transfer, whichever suits you.",
			},
			{
				question: "Can I book a last-minute ride?",
				answer:
					"Yes, if I’m free and not too far away. In that case, call me directly, it’s quicker. For a flight or a train, it’s safer to book ahead.",
			},
			{
				question: "Which cities do you cover?",
				answer:
					"I’m based in Avignon and drive all over the region: Aix-en-Provence, Nîmes, Arles, Marseille, Montpellier, plus the airports and TGV stations.",
			},
			{
				question: "What if my flight or train is delayed?",
				answer:
					"No problem. I track your flight or train and wait for you, at no extra cost.",
			},
			{
				question: "Can I cancel my booking?",
				answer:
					"Yes, free of charge, as long as you let me know by the day before.",
			},
			{
				question: "Are children and pets welcome?",
				answer:
					"Yes. I have a child seat and pets are welcome. Just mention it in your quote request.",
			},
		],
	},
	contact: {
		eyebrow: "Contact",
		title: "Got a trip coming up? Call me, I answer 24/7",
		callNow: "Call now",
		quote: "Get a quote",
		zoneLabel: "Area",
		zoneValue: "Avignon, 84000 · Provence, France",
		phoneLabel: "Phone",
		emailLabel: "Email",
		availabilityLabel: "Availability",
		availabilityValue: "24/7",
	},
	film: {
		eyebrow: "The N-drive film",
		title: "A night in Provence.",
		text: "Turn the sound up and let’s go.",
		soundHint: "Better with sound",
		marquee: ["NIGHT RIDE", "N-DRIVE", "AVIGNON", "PROVENCE"],
		chips: {
			music: "Original music",
			musicSub: "120 BPM · made for N-drive",
			place: "Avignon · 11:47 PM",
			placeSub: "I leave when you want",
			rating: "5.0 on Google",
			ratingSub: "Rated by real clients",
			always: "24/7",
			alwaysSub: "Airports and stations",
		},
		cta: "Book my ride",
		ctaTransition: "Heading to your quote",
		play: "Play the film",
		replay: "Watch again",
		pause: "Pause",
		resume: "Resume",
		mute: "Mute",
		unmute: "Unmute",
		canvasLabel:
			"N-drive animated film: night in Avignon, the cities covered, 24/7 availability and a 5.0 Google rating.",
		scenes: {
			place: "AVIGNON · 11:47 PM",
			intro: ["Night", "falls."],
			hook: ["Your", "private", "driver."],
			destLabel: "DESTINATIONS",
			cities: [
				"Avignon",
				"TGV station",
				"Marseille Airport",
				"Aix-en-Provence",
				"Nîmes",
				"Arles",
				"Montpellier",
				"All of Provence",
			],
			always: ["24/7", "365"],
			ratingValue: "5.0",
			ratingLabel: "GOOGLE REVIEWS",
			tagline: "PRIVATE DRIVER · AVIGNON, PROVENCE",
			cta: "Free quote",
			phone: "+33 7 67 60 32 84",
		},
	},
	destinationPage: {
		home: "Home",
		breadcrumbLabel: "Breadcrumb",
		cta: "Get a free quote",
		placesTitle: "Where I pick up and drop off",
		quoteNote: "The quote is free, and you know the price before you get in.",
		othersTitle: "Other trips",
		nearbyTitle: "Nearby trips",
		alsoServes: "I also pick up in",
		faqEyebrow: "Good to know",
		faqTitle: "Before you book",
		zones: "Areas served",
		allZones: "All areas served",
		serviceType: "Private driver",
		ogLocale: "en_GB",
		ogImageAlt: "N-drive private driver sedan",
	},
	footer: {
		tagline:
			"Private driver in Avignon, available day and night for trips to the airport, the station or anywhere in Provence. Free quote, price agreed upfront.",
		navTitle: "Navigation",
		destinationsTitle: "Destinations",
		contactTitle: "Contact",
		legal: "Legal notice (FR)",
		privacy: "Privacy (FR)",
		rights: "All rights reserved.",
		bottom: "Private driver · Provence, France",
	},
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale];
}

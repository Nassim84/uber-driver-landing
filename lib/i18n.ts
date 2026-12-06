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
			{ label: "Demande de devis", anchor: "devis" },
			{ label: "Notre priorité", anchor: "priorite" },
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
		text: "Transferts aéroports et gares TGV, trajets professionnels ou personnels dans toute la Provence. Un service VTC fiable, ponctuel et sur mesure, pensé pour votre confort.",
		cta: "Demander un devis",
		imageAlt: "Berline noire de luxe N-drive la nuit en ville",
		stats: [
			{ label: "Ponctualité", value: "100%" },
			{ label: "Trajets sécurisés", value: "Pro" },
			{ label: "Avis Google", value: "5,0/5" },
		],
	},
	quote: {
		eyebrow: "Obtenez un devis",
		title: "Service VTC fiable et ponctuel",
		text: "Zakaria, votre chauffeur VTC expérimenté, vous accompagne dans tous vos déplacements en Provence-Alpes-Côte d'Azur et ses alentours. Réservez simplement, profitez d'un service premium, d'un véhicule propre et confortable, et d'une ponctualité sans faille.",
		features: [
			"Transferts aéroports & gares",
			"Trajets pros & personnels",
			"Véhicule propre & confortable",
			"Sur mesure et bienveillant",
		],
		formTitleStart: "Demander un devis pour votre",
		formTitleHighlight: "trajet",
		successTitle: "Demande envoyée !",
		successText:
			"Merci, nous revenons vers vous très rapidement pour confirmer votre trajet.",
		newRequest: "Faire une nouvelle demande",
		fields: {
			name: { label: "Nom", placeholder: "Votre nom" },
			email: { label: "Email", placeholder: "vous@email.com" },
			phone: { label: "Téléphone", placeholder: "06 12 34 56 78" },
			from: { label: "Lieu de départ", placeholder: "Avignon…" },
			to: { label: "Lieu d'arrivée", placeholder: "Aéroport Marseille…" },
			date: { label: "Date et heure" },
			message: {
				label: "Message",
				optional: "(facultatif)",
				placeholder: "Nombre de passagers, bagages, précisions…",
			},
		},
		submit: "Demander un devis",
		sending: "Envoi en cours…",
		privacyNote: "Vos informations servent uniquement à traiter votre demande.",
		privacyLink: "En savoir plus",
		errors: {
			invalidEmail: "⚠️ Email invalide",
			invalidPhone: "⚠️ Téléphone invalide",
			sameAddress: "⚠️ Le départ et l'arrivée ne peuvent pas être identiques",
			pastDate: "⚠️ La date doit être dans le futur",
			network:
				"❌ Une erreur est survenue lors de l'envoi du devis. Réessayez ou appelez-nous directement.",
		},
	},
	strengths: {
		eyebrow: "Votre confort, notre priorité",
		title: "Bien plus qu’un simple trajet",
		text: "Ce qui fait la différence : un service premium construit autour de votre tranquillité, du premier appel jusqu’à l’arrivée.",
		items: [
			{
				title: "Ponctualité garantie",
				text: "Toujours à l’heure, avec un suivi de vos horaires de vol et de train pour ne jamais vous faire attendre.",
			},
			{
				title: "Véhicule premium",
				text: "Une berline propre, confortable et entretenue, pour voyager dans les meilleures conditions.",
			},
			{
				title: "Sécurité & sérénité",
				text: "Conduite souple et sécurisée par un chauffeur professionnel qui connaît parfaitement la région.",
			},
			{
				title: "Service sur mesure",
				text: "Chaque trajet est pensé pour vous : accueil personnalisé, discrétion et attention aux détails.",
			},
			{
				title: "Toute la région",
				text: "Aéroports, gares, événements ou longues distances en Provence-Alpes-Côte d’Azur et au-delà.",
			},
			{
				title: "Tarifs transparents",
				text: "Un devis clair et sans surprise, communiqué à l’avance pour chacun de vos déplacements.",
			},
		],
	},
	destinations: {
		eyebrow: "Nos destinations",
		title: "Principales destinations desservies",
		text: "Cliquez sur une destination pour tout savoir sur votre trajet. Et bien d’autres encore sur simple demande.",
		also: "Également :",
		linkPrefix: "VTC",
	},
	reviews: {
		eyebrow: "Ils nous font confiance",
		title: "Les avis de nos clients",
		googleReviews: "avis Google",
		reviewSource: "Avis Google",
		seeAll: (count: number) => `Voir les ${count} avis sur Google`,
		starsLabel: "5 étoiles sur 5",
	},
	faq: {
		eyebrow: "Questions fréquentes",
		title: "Tout savoir sur votre trajet VTC",
		items: [
			{
				question: "Comment réserver un VTC avec N-drive ?",
				answer:
					"Remplissez le formulaire de demande de devis ou appelez directement le +33 7 67 60 32 84. Zakaria vous recontacte rapidement pour confirmer le trajet et le prix.",
			},
			{
				question: "Combien coûte une course ?",
				answer:
					"Chaque trajet fait l’objet d’un devis gratuit et personnalisé, selon la distance, l’horaire et vos besoins. Le prix est toujours annoncé avant la course : aucune surprise à l’arrivée.",
			},
			{
				question: "Quels moyens de paiement acceptez-vous ?",
				answer:
					"Tous les moyens de paiement courants sont acceptés : carte bancaire, espèces ou virement.",
			},
			{
				question: "Puis-je réserver une course à la dernière minute ?",
				answer:
					"Oui, selon la disponibilité du chauffeur et sa distance du point de départ. Le plus simple est d’appeler directement. Pour un trajet important (aéroport, gare), mieux vaut réserver à l’avance.",
			},
			{
				question: "Quelles villes desservez-vous ?",
				answer:
					"N-drive est basé à Avignon et intervient dans toute la région : Aix-en-Provence, Nîmes, Arles, Marseille, Montpellier, ainsi que les aéroports et gares TGV.",
			},
			{
				question: "Que se passe-t-il si mon vol ou mon train a du retard ?",
				answer:
					"Pas d’inquiétude : votre chauffeur suit votre arrivée et vous attend, sans frais supplémentaires.",
			},
			{
				question: "Puis-je annuler ma réservation ?",
				answer:
					"Oui, l’annulation est gratuite si vous prévenez au plus tard la veille du trajet.",
			},
			{
				question: "Voyagez-vous avec des enfants ou des animaux ?",
				answer:
					"Oui. Un siège enfant est disponible et les animaux sont les bienvenus : précisez-le simplement lors de votre demande de devis.",
			},
		],
	},
	contact: {
		eyebrow: "Contact",
		title: "Disponible 24h/24 et 7j/7 pour répondre à vos appels",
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
		text: "Montez le son et laissez-vous conduire.",
		soundHint: "Son conseillé",
		marquee: ["NIGHT RIDE", "N-DRIVE", "AVIGNON", "PROVENCE"],
		chips: {
			music: "Musique originale",
			musicSub: "120 BPM · composée pour N-drive",
			place: "Avignon · 23:47",
			placeSub: "Départ quand vous voulez",
			rating: "5,0 sur Google",
			ratingSub: "Avis clients vérifiés",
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
			"Film d’animation N-drive : la nuit à Avignon, les destinations desservies, la disponibilité 24h/24 et la note Google de 5,0.",
		scenes: {
			place: "AVIGNON · 23:47",
			intro: ["La nuit", "tombe."],
			hook: ["Votre", "chauffeur", "privé."],
			destLabel: "DESTINATIONS",
			cities: ["Avignon", "Gare TGV", "Aéroport Marseille", "Aix-en-Provence", "Nîmes", "Arles", "Montpellier", "Toute la Provence"],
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
		placesTitle: "Lieux desservis",
		quoteNote: "Chaque trajet fait l’objet d’un devis gratuit : le prix vous est annoncé avant la course.",
		othersTitle: "Nos autres destinations",
		serviceType: "Chauffeur privé VTC",
		ogLocale: "fr_FR",
		ogImageAlt: "Berline de chauffeur privé N-drive",
	},
	footer: {
		tagline:
			"Chauffeur privé disponible 24h/24 et 7j/7 pour tous vos déplacements : aéroports, trajets professionnels ou personnels. Un service fiable, ponctuel et sur mesure, pensé pour votre confort.",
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
			{ label: "Get a quote", anchor: "devis" },
			{ label: "Why us", anchor: "priorite" },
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
		text: "Airport and TGV station transfers, business or leisure trips across Provence. A reliable, punctual and tailor-made chauffeur service, designed for your comfort.",
		cta: "Get a free quote",
		imageAlt: "Black luxury N-drive sedan at night in the city",
		stats: [
			{ label: "Punctuality", value: "100%" },
			{ label: "Safe rides", value: "Pro" },
			{ label: "Google reviews", value: "5.0/5" },
		],
	},
	quote: {
		eyebrow: "Get a quote",
		title: "A reliable, punctual private driver",
		text: "Zakaria, your experienced private driver, takes you wherever you need to go in Provence and the surrounding area. Book in a few clicks and enjoy a premium service, a clean and comfortable car, and perfect punctuality.",
		features: [
			"Airport & station transfers",
			"Business & leisure trips",
			"Clean, comfortable car",
			"Friendly, tailor-made service",
		],
		formTitleStart: "Request a quote for your",
		formTitleHighlight: "ride",
		successTitle: "Request sent!",
		successText: "Thank you, we will get back to you very shortly to confirm your ride.",
		newRequest: "Send another request",
		fields: {
			name: { label: "Name", placeholder: "Your name" },
			email: { label: "Email", placeholder: "you@email.com" },
			phone: { label: "Phone", placeholder: "+44 7700 900123" },
			from: { label: "Pick-up location", placeholder: "Avignon…" },
			to: { label: "Drop-off location", placeholder: "Marseille Airport…" },
			date: { label: "Date and time" },
			message: {
				label: "Message",
				optional: "(optional)",
				placeholder: "Number of passengers, luggage, details…",
			},
		},
		submit: "Request a quote",
		sending: "Sending…",
		privacyNote: "Your details are only used to handle your request.",
		privacyLink: "Privacy policy (in French)",
		errors: {
			invalidEmail: "⚠️ Invalid email address",
			invalidPhone: "⚠️ Invalid phone number",
			sameAddress: "⚠️ Pick-up and drop-off locations cannot be the same",
			pastDate: "⚠️ The date must be in the future",
			network:
				"❌ Something went wrong while sending your request. Please try again or call us directly.",
		},
	},
	strengths: {
		eyebrow: "Your comfort comes first",
		title: "Much more than a ride",
		text: "What makes the difference: a premium service built around your peace of mind, from the first call to your arrival.",
		items: [
			{
				title: "Guaranteed punctuality",
				text: "Always on time, with your flight and train times monitored so you never have to wait.",
			},
			{
				title: "Premium car",
				text: "A clean, comfortable and well-maintained sedan, so you travel in the best conditions.",
			},
			{
				title: "Safe & relaxed",
				text: "Smooth, safe driving by a professional driver who knows the region inside out.",
			},
			{
				title: "Tailor-made service",
				text: "Every ride is designed around you: personal welcome, discretion and attention to detail.",
			},
			{
				title: "The whole region",
				text: "Airports, train stations, events and longer trips across Provence.",
			},
			{
				title: "Transparent prices",
				text: "A clear quote with no surprises, sent in advance for every trip.",
			},
		],
	},
	destinations: {
		eyebrow: "Destinations",
		title: "Main destinations",
		text: "Here are the trips our clients book most often. Many more destinations on request.",
		also: "Also:",
		linkPrefix: "Private driver",
	},
	reviews: {
		eyebrow: "They trust us",
		title: "What our clients say",
		googleReviews: "Google reviews",
		reviewSource: "Google review",
		seeAll: (count: number) => `See all ${count} reviews on Google`,
		starsLabel: "5 out of 5 stars",
	},
	faq: {
		eyebrow: "FAQ",
		title: "Everything you need to know about your ride",
		items: [
			{
				question: "How do I book a ride with N-drive?",
				answer:
					"Fill in the quote request form or call +33 7 67 60 32 84. Zakaria will quickly get back to you to confirm the trip and the price.",
			},
			{
				question: "How much does a ride cost?",
				answer:
					"Every trip gets a free, personalised quote based on distance, time and your needs. The price is always confirmed before the ride: no surprises on arrival.",
			},
			{
				question: "Which payment methods do you accept?",
				answer: "All common payment methods are accepted: card, cash or bank transfer.",
			},
			{
				question: "Can I book a last-minute ride?",
				answer:
					"Yes, depending on the driver’s availability and how far away the pick-up point is. The easiest way is to call directly. For important trips (airport, train station), it is best to book in advance.",
			},
			{
				question: "Which cities do you serve?",
				answer:
					"N-drive is based in Avignon and covers the whole region: Aix-en-Provence, Nîmes, Arles, Marseille, Montpellier, as well as airports and TGV stations.",
			},
			{
				question: "What if my flight or train is delayed?",
				answer:
					"Don’t worry: your driver tracks your arrival and waits for you at no extra cost.",
			},
			{
				question: "Can I cancel my booking?",
				answer: "Yes, cancellation is free if you let us know by the day before your trip at the latest.",
			},
			{
				question: "Are children and pets welcome?",
				answer:
					"Yes. A child seat is available and pets are welcome: just mention it in your quote request.",
			},
		],
	},
	contact: {
		eyebrow: "Contact",
		title: "Available 24/7 to take your calls",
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
		text: "Turn the sound up and sit back.",
		soundHint: "Sound on recommended",
		marquee: ["NIGHT RIDE", "N-DRIVE", "AVIGNON", "PROVENCE"],
		chips: {
			music: "Original music",
			musicSub: "120 BPM · made for N-drive",
			place: "Avignon · 11:47 PM",
			placeSub: "Leave whenever you like",
			rating: "5.0 on Google",
			ratingSub: "Verified client reviews",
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
			"N-drive animated film: night in Avignon, the destinations served, 24/7 availability and a 5.0 Google rating.",
		scenes: {
			place: "AVIGNON · 11:47 PM",
			intro: ["Night", "falls."],
			hook: ["Your", "private", "driver."],
			destLabel: "DESTINATIONS",
			cities: ["Avignon", "TGV station", "Marseille Airport", "Aix-en-Provence", "Nîmes", "Arles", "Montpellier", "All of Provence"],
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
		placesTitle: "Areas served",
		quoteNote: "Every trip comes with a free quote: you know the price before the ride.",
		othersTitle: "Other destinations",
		serviceType: "Private driver",
		ogLocale: "en_GB",
		ogImageAlt: "N-drive private driver sedan",
	},
	footer: {
		tagline:
			"Private driver available 24/7 for all your trips: airports, business or leisure rides. A reliable, punctual and tailor-made service, designed for your comfort.",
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

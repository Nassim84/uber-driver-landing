import type { Destination } from "@/lib/destinations";

/**
 * Pages locales (français uniquement) : Vaucluse, Bouches-du-Rhône, Var et Gard.
 *
 * Règle à garder : chaque page dit quelque chose de vrai et de propre à la ville (gare, lieux,
 * événements, accès). Une page recopiée en changeant le nom de la ville est une « page satellite »
 * pour Google et peut pénaliser tout le site.
 *
 * Temps de trajet : calculés de mairie à mairie (OpenStreetMap), arrondis.
 */

// En attendant de vraies photos prises sur place
const CAR = {
	image: "/images/hero-car.webp",
	imageAlt: "Berline noire du chauffeur VTC N-drive",
};

const UPDATED = "2026-12-30";

export const DESTINATIONS_PROVENCE: Destination[] = [
	// ---------- Aéroports ----------
	{
		slug: "transfert-aeroport-avignon",
		name: "Aéroports depuis Avignon",
		title: "Transfert aéroport depuis Avignon en VTC",
		description:
			"D’Avignon à l’aéroport de Marseille, Nîmes ou Montpellier avec un chauffeur VTC. Temps de trajet, suivi du vol, attente sans frais. Devis gratuit.",
		h1: "Transfert aéroport depuis Avignon",
		intro:
			"Marseille, Nîmes ou Montpellier : trois aéroports se rejoignent facilement depuis Avignon. Je vous dépose devant le terminal et je viens vous chercher au retour, à n’importe quelle heure.",
		image: "/images/aeroport.webp",
		imageAlt: "Terminal d’aéroport avec un avion au décollage",
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Quel aéroport choisir au départ d’Avignon ?",
				text: "Marseille Provence est à environ 1 h et propose le plus de vols. Nîmes-Garons est le plus proche, à environ 45 minutes, avec quelques lignes à bas prix. Montpellier Méditerranée est à environ 1 h 10. Regardez l’heure du vol autant que son prix : un départ à 6 h change tout.",
			},
			{
				title: "Et l’aéroport Avignon-Provence ?",
				text: "Il se trouve à Montfavet, à un quart d’heure du centre, mais il n’accueille plus de vols de ligne : il sert surtout à l’aviation d’affaires et aux vols privés. Si vous y atterrissez, je vous attends à la sortie et je vous conduis où vous voulez.",
			},
			{
				title: "Comment je calcule l’heure de départ",
				text: "Je pars de l’heure de fermeture de l’enregistrement, j’ajoute la route et une marge pour les bouchons de l’A7 ou de l’A9. Vous savez donc à l’avance à quelle heure je passe. Au retour, je suis votre vol : s’il a du retard, j’attends et le prix ne bouge pas.",
			},
		],
		places: [
			"Aéroport Marseille Provence (Marignane)",
			"Aéroport de Nîmes-Garons",
			"Aéroport Montpellier Méditerranée",
			"Aéroport Avignon-Provence (vols privés)",
			"Avignon et toutes les communes autour",
		],
		travel: "Depuis Avignon : Nîmes environ 45 minutes, Marseille environ 1 heure, Montpellier environ 1 h 10.",
		faq: [
			{
				question: "Combien de temps avant mon vol faut-il partir d’Avignon ?",
				answer:
					"Pour un vol en Europe depuis Marseille, comptez en général un départ 3 h avant le décollage : 1 h de route et 2 h sur place. Je vous confirme l’heure exacte selon votre vol et le jour.",
			},
			{
				question: "Faites-vous les vols très tôt le matin ou tard le soir ?",
				answer:
					"Oui, je travaille jour et nuit. Réservez au moins la veille pour un départ avant 7 h, c’est plus sûr.",
			},
		],
		nearby: ["transfert-aeroport-marseille", "vtc-gare-tgv-avignon", "vtc-avignon", "vtc-nimes", "vtc-montpellier"],
	},

	// ---------- Vaucluse (84) ----------
	{
		slug: "vtc-orange",
		name: "Orange",
		title: "VTC Orange (84) : gare, Chorégies, aéroport",
		description:
			"Chauffeur VTC à Orange : gare, théâtre antique, Chorégies, base aérienne 115, Avignon TGV et aéroport de Marseille. Devis gratuit, prix fixé à l’avance.",
		h1: "Votre chauffeur VTC à Orange",
		intro:
			"Orange est à une demi-heure d’Avignon. Je viens vous chercher chez vous, à l’hôtel ou à la gare, et je vous emmène à Avignon TGV, à l’aéroport de Marseille ou ailleurs en Provence.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "D’Orange à Avignon TGV ou à l’aéroport",
				text: "Peu de TGV s’arrêtent à Orange. Pour la plupart des grandes lignes, il faut rejoindre la gare d’Avignon TGV, à environ 35 minutes. Pour l’aéroport de Marseille, comptez environ 1 h 10. Donnez-moi votre numéro de train ou de vol, je cale l’heure de départ.",
			},
			{
				title: "Les soirs de Chorégies au théâtre antique",
				text: "L’été, les Chorégies remplissent le théâtre antique et les rues autour. Les spectacles finissent tard et rentrer devient compliqué sans voiture. Je vous dépose à quelques pas de l’entrée et je vous retrouve à la sortie, à l’endroit qu’on a choisi ensemble.",
			},
			{
				title: "Base aérienne 115 et vignobles",
				text: "Je fais aussi les trajets de travail vers la base aérienne 115 et les zones d’activités. Et si vous partez déguster du côté de Châteauneuf-du-Pape ou de Gigondas, laissez-moi le volant.",
			},
		],
		places: [
			"Gare d’Orange",
			"Théâtre antique et arc de triomphe",
			"Base aérienne 115",
			"Hôpital d’Orange",
			"Châteauneuf-du-Pape",
			"Courthézon, Jonquières et Piolenc",
		],
		travel: "Avignon → Orange : environ 30 minutes, selon la circulation.",
		faq: [
			{
				question: "Combien de temps faut-il entre Orange et la gare d’Avignon TGV ?",
				answer:
					"Environ 35 minutes par l’A7. Aux heures de pointe, je prévois 10 à 15 minutes de plus pour que vous ne couriez pas sur le quai.",
			},
			{
				question: "Pouvez-vous m’attendre pendant un spectacle au théâtre antique ?",
				answer:
					"Oui. On fixe l’aller et le retour dans le même devis. Si le spectacle dure plus longtemps que prévu, appelez-moi, je m’adapte.",
			},
		],
		nearby: ["vtc-sorgues", "vtc-carpentras", "vtc-bollene", "vtc-vaison-la-romaine", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-carpentras",
		name: "Carpentras",
		title: "VTC Carpentras : chauffeur privé 24h/24",
		description:
			"Chauffeur VTC à Carpentras, Monteux et Pernes-les-Fontaines : gare TGV, aéroport, mont Ventoux, Parc Spirou, rendez-vous médicaux. Devis gratuit.",
		h1: "Chauffeur VTC à Carpentras et dans le Comtat",
		intro:
			"Un train à Avignon TGV, un avion à Marseille ou une journée au pied du Ventoux ? Je vous prends à Carpentras, à Monteux ou à Pernes-les-Fontaines, avec un prix fixé avant de partir.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Gare de Carpentras ou gare TGV ?",
				text: "Le TER relie Carpentras à Avignon, mais il ne roule pas la nuit et les correspondances sont parfois serrées. Avec des valises, des enfants ou un train très matinal, le trajet direct jusqu’à Avignon TGV prend environ 35 minutes, de porte à porte.",
			},
			{
				title: "Mont Ventoux, marché du vendredi et Parc Spirou",
				text: "Le vendredi matin, le marché de Carpentras occupe tout le centre et se garer relève du sport. En hiver s’y ajoute le marché aux truffes. Je peux aussi vous déposer au Parc Spirou, à Monteux, ou à Bédoin, au départ du Ventoux.",
			},
			{
				title: "Rendez-vous médicaux et trajets du quotidien",
				text: "Une consultation à Avignon, une sortie d’hôpital, un parent à accompagner : je vous dépose devant l’entrée et je peux attendre la fin du rendez-vous. Dites-moi simplement si la personne a du mal à marcher, je prévois le temps qu’il faut.",
			},
		],
		places: [
			"Gare de Carpentras",
			"Centre-ville et marché du vendredi",
			"Parc Spirou et Wave Island (Monteux)",
			"Pernes-les-Fontaines",
			"Bédoin et mont Ventoux",
			"Mazan, Aubignan et Sarrians",
		],
		travel: "Avignon → Carpentras : environ 30 minutes, selon la circulation.",
		faq: [
			{
				question: "Pouvez-vous venir me chercher à Monteux ou à Pernes-les-Fontaines ?",
				answer:
					"Oui, sans détour par Carpentras. Monteux est à environ 25 minutes d’Avignon et Pernes à environ 30 minutes. Indiquez l’adresse exacte dans le devis.",
			},
			{
				question: "Combien de temps de Carpentras à l’aéroport de Marseille ?",
				answer:
					"Environ 1 h 10 quand ça roule bien. Le matin en semaine, je pars plus tôt à cause du trafic autour d’Avignon et de Marseille.",
			},
		],
		nearby: ["vtc-orange", "vtc-l-isle-sur-la-sorgue", "vtc-vaison-la-romaine", "vtc-sorgues", "transfert-aeroport-marseille"],
	},
	{
		slug: "vtc-cavaillon",
		name: "Cavaillon",
		title: "VTC Cavaillon : chauffeur privé, gare, Luberon",
		description:
			"Chauffeur privé VTC à Cavaillon : gare, aéroport de Marseille en 45 minutes, Avignon TGV, villages du Luberon. Jour et nuit, devis gratuit.",
		h1: "Chauffeur privé VTC à Cavaillon",
		intro:
			"Cavaillon est bien placée : 45 minutes de l’aéroport de Marseille, un peu plus d’une demi-heure d’Avignon, et le Luberon à la sortie de la ville. Dites-moi où vous allez, je viens vous chercher.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "De Cavaillon à l’aéroport de Marseille",
				text: "Depuis Cavaillon, l’A7 descend tout droit vers Marignane. Le trajet prend environ 45 minutes, sans passer par Avignon. C’est souvent plus simple que de laisser sa voiture une semaine au parking de l’aéroport.",
			},
			{
				title: "Vers les villages du Luberon",
				text: "Gordes, Ménerbes, Oppède, Bonnieux, Roussillon : ces villages sont mal desservis par les cars, et presque plus du tout le soir. Je vous emmène à votre location, au restaurant ou à un mariage dans un domaine, et je reviens à l’heure convenue.",
			},
			{
				title: "Trajets professionnels",
				text: "Marché d’intérêt national, zones d’activités, entreprises de transport et d’agroalimentaire : je peux conduire vos collaborateurs et vos visiteurs, avec une facture à la clé. Pour des trajets réguliers, on se met d’accord une fois pour toutes.",
			},
		],
		places: [
			"Gare de Cavaillon",
			"Centre-ville et colline Saint-Jacques",
			"Marché d’intérêt national (MIN)",
			"Hôpital de Cavaillon",
			"Gordes, Ménerbes et Oppède-le-Vieux",
			"Caumont-sur-Durance",
		],
		travel: "Avignon → Cavaillon : environ 35 minutes, selon la circulation.",
		faq: [
			{
				question: "Je suis à la gare de Cavaillon sans voiture, pouvez-vous m’emmener dans le Luberon ?",
				answer:
					"Oui. Réservez avant votre départ en me donnant l’heure du train. Je vous attends devant la gare et on part directement vers le village.",
			},
			{
				question: "Faites-vous des allers-retours dans la journée depuis Cavaillon ?",
				answer:
					"Oui, pour un rendez-vous, une visite ou une journée à Aix ou à Marseille. Le devis comprend l’aller et le retour.",
			},
		],
		nearby: ["vtc-l-isle-sur-la-sorgue", "vtc-apt-luberon", "vtc-saint-remy-de-provence", "vtc-chateaurenard", "transfert-aeroport-marseille"],
	},
	{
		slug: "vtc-l-isle-sur-la-sorgue",
		name: "L’Isle-sur-la-Sorgue",
		title: "VTC L’Isle-sur-la-Sorgue : chauffeur privé",
		description:
			"Chauffeur VTC à L’Isle-sur-la-Sorgue : antiquaires, Fontaine-de-Vaucluse, Le Thor, gare d’Avignon TGV, aéroport de Marseille. Devis gratuit.",
		h1: "VTC à L’Isle-sur-la-Sorgue",
		intro:
			"Le dimanche, L’Isle-sur-la-Sorgue déborde de monde et les parkings sont pleins dès le matin. Venez sans voiture : je vous dépose près des quais et je reviens quand vous avez fini de chiner.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Antiquaires, brocantes et grandes foires",
				text: "La ville vit au rythme de ses antiquaires, avec deux grandes foires à Pâques et autour du 15 août. Vous avez craqué pour un miroir ou une lampe ? Prévenez-moi, je vous dirai si l’objet rentre dans le coffre de la berline.",
			},
			{
				title: "Fontaine-de-Vaucluse et la vallée",
				text: "La source de Fontaine-de-Vaucluse est à une dizaine de minutes. L’été, la route et les parkings saturent vite. Je peux vous y déposer, puis vous ramener à L’Isle, à Gordes ou à votre hôtel d’Avignon.",
			},
			{
				title: "Trains et avions",
				text: "La gare de L’Isle est sur la ligne TER d’Avignon. Pour un TGV ou un avion, le trajet direct évite un changement avec les bagages : environ 40 minutes jusqu’à Avignon TGV, environ 1 h jusqu’à l’aéroport de Marseille.",
			},
		],
		places: [
			"Quais de la Sorgue et antiquaires",
			"Gare de L’Isle–Fontaine-de-Vaucluse",
			"Fontaine-de-Vaucluse",
			"Le Thor",
			"Saumane-de-Vaucluse",
			"Velleron",
		],
		travel: "Avignon → L’Isle-sur-la-Sorgue : environ 35 minutes, selon la circulation.",
		faq: [
			{
				question: "Quels sont les jours de marché à L’Isle-sur-la-Sorgue ?",
				answer:
					"Le jeudi et le dimanche matin. Le dimanche est le plus animé, avec les brocanteurs en plus. Arrivez avant 10 h si vous voulez marcher tranquillement.",
			},
			{
				question: "Desservez-vous aussi Le Thor ?",
				answer:
					"Oui, Le Thor est sur la route entre Avignon et L’Isle. Je peux vous y prendre ou vous y déposer, de jour comme de nuit.",
			},
		],
		nearby: ["vtc-cavaillon", "vtc-carpentras", "vtc-apt-luberon", "vtc-le-pontet", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-sorgues",
		name: "Sorgues",
		title: "VTC Sorgues et Châteauneuf-du-Pape",
		description:
			"Chauffeur VTC à Sorgues, Entraigues, Bédarrides et Châteauneuf-du-Pape : gare, Avignon TGV, aéroport, dégustations. Devis gratuit, jour et nuit.",
		h1: "Chauffeur VTC à Sorgues",
		intro:
			"Sorgues est à moins de 20 minutes d’Avignon, donc je peux souvent venir assez vite. Gare, aéroport, soirée ou dégustation à Châteauneuf-du-Pape : appelez-moi ou demandez un devis.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Dégustation à Châteauneuf-du-Pape",
				text: "Les caves de Châteauneuf-du-Pape sont à dix minutes de Sorgues. Je vous conduis d’un domaine à l’autre, à votre rythme, et personne n’a besoin de rester sobre pour reprendre la route. Pensez à réserver vos visites, beaucoup de domaines le demandent.",
			},
			{
				title: "Vers Avignon, la gare TGV et l’aéroport",
				text: "Comptez environ 25 minutes jusqu’à Avignon TGV et environ 1 h jusqu’à l’aéroport de Marseille. Le matin, l’entrée d’Avignon bouchonne : je préfère partir un quart d’heure plus tôt.",
			},
			{
				title: "Entraigues, Bédarrides et les zones d’activités",
				text: "Vous recevez un client, un technicien ou un candidat ? Je vais le chercher au train et je le dépose devant l’entreprise, à Sorgues, à Entraigues ou à Bédarrides. Il repart de la même façon en fin de journée.",
			},
		],
		places: [
			"Gare de Sorgues–Châteauneuf-du-Pape",
			"Centre de Sorgues",
			"Châteauneuf-du-Pape",
			"Entraigues-sur-la-Sorgue",
			"Bédarrides",
			"Zones d’activités de Sorgues",
		],
		travel: "Avignon → Sorgues : environ 20 minutes, selon la circulation.",
		faq: [
			{
				question: "Peut-on réserver un chauffeur à la demi-journée pour les vignobles ?",
				answer:
					"Oui. Dites-moi combien vous êtes, les domaines qui vous intéressent et l’heure de retour. Je vous fais un devis pour l’ensemble.",
			},
			{
				question: "Pouvez-vous venir à Sorgues le soir même ?",
				answer:
					"Si je suis libre, oui. Pour une demande de dernière minute, appelez au +33 7 67 60 32 84, c’est le plus rapide.",
			},
		],
		nearby: ["vtc-le-pontet", "vtc-orange", "vtc-carpentras", "vtc-avignon", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-le-pontet",
		name: "Le Pontet",
		title: "VTC Le Pontet, Vedène, Morières",
		description:
			"Chauffeur VTC au Pontet, à Vedène, Morières et Saint-Saturnin-lès-Avignon : gares, aéroport de Marseille, soirées à Avignon. Devis gratuit.",
		h1: "VTC au Pontet, à Vedène et à Morières",
		intro:
			"Vous habitez au nord ou à l’est d’Avignon ? Le Pontet, Vedène, Morières et Saint-Saturnin sont à un quart d’heure du centre. Je passe vous prendre devant chez vous, même pour un petit trajet.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Une soirée à Avignon sans chercher de place",
				text: "Restaurant, théâtre, festival en juillet : garer sa voiture près des remparts prend parfois plus de temps que le trajet. Je vous dépose à une porte de la ville et je vous ramène au Pontet ou à Vedène quand vous avez terminé.",
			},
			{
				title: "Gares et aéroport",
				text: "Avignon TGV est à environ 20 minutes et l’aéroport de Marseille à environ 1 h par l’A7, que l’on prend à l’échangeur d’Avignon Nord. Pour un départ en famille, dites-moi le nombre de valises et l’âge des enfants.",
			},
			{
				title: "Hôtels et zone d’Avignon Nord",
				text: "Vous dormez près de la zone commerciale d’Avignon Nord sans voiture ? Je vous emmène en centre-ville, à la gare ou chez votre client, tôt le matin comme après le dîner.",
			},
		],
		places: [
			"Centre du Pontet",
			"Zone commerciale d’Avignon Nord",
			"Vedène",
			"Morières-lès-Avignon",
			"Saint-Saturnin-lès-Avignon",
			"Hôtels de l’échangeur Avignon Nord",
		],
		travel: "Centre d’Avignon → Le Pontet : environ 15 minutes, selon la circulation.",
		faq: [
			{
				question: "Acceptez-vous les courtes distances ?",
				answer:
					"Oui, si je suis disponible. Le mieux est de réserver à l’avance, car un petit trajet se glisse facilement entre deux plus longs.",
			},
			{
				question: "Peut-on réserver pour plusieurs personnes avec des arrêts différents ?",
				answer:
					"Oui, par exemple un premier arrêt à Vedène puis un second à Morières. Notez les adresses dans le message du devis.",
			},
		],
		nearby: ["vtc-avignon", "vtc-sorgues", "vtc-l-isle-sur-la-sorgue", "vtc-villeneuve-les-avignon", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-pertuis",
		name: "Pertuis",
		title: "VTC Pertuis : Cadarache, ITER, sud Luberon",
		description:
			"Chauffeur VTC à Pertuis : trajets vers Cadarache et ITER, Aix TGV, aéroport de Marseille, Lourmarin et le sud Luberon. Devis gratuit.",
		h1: "Chauffeur VTC à Pertuis et dans le sud Luberon",
		intro:
			"Pertuis regarde plus vers Aix que vers Avignon. Je couvre ce secteur sur réservation, pour des trajets vers l’aéroport, la gare d’Aix TGV, Cadarache ou les villages du sud Luberon.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Cadarache et ITER",
				text: "Les sites du CEA et d’ITER, à Saint-Paul-lez-Durance, sont à environ 25 minutes de Pertuis. Je peux conduire vos visiteurs et vos équipes depuis l’aéroport ou la gare TGV. Prévoyez une pièce d’identité : l’accès aux sites est contrôlé, je vous dépose à l’accueil.",
			},
			{
				title: "Aéroport de Marseille et Aix TGV",
				text: "L’aéroport est à environ 50 minutes de Pertuis. La gare d’Aix TGV est sur le même chemin. Entre Pertuis et Aix, la route est très chargée le matin et en fin d’après-midi, je pars donc avec de la marge.",
			},
			{
				title: "Lourmarin, Ansouis et les mariages au domaine",
				text: "Lourmarin, Ansouis, Cucuron ou La Tour-d’Aigues : l’été, les domaines du coin accueillent mariages et séminaires. Je peux faire la navette entre l’hôtel et la réception pour une partie des invités.",
			},
		],
		places: [
			"Gare de Pertuis",
			"CEA Cadarache et ITER",
			"Lourmarin",
			"Ansouis et Cucuron",
			"La Tour-d’Aigues",
			"Gare d’Aix-en-Provence TGV",
		],
		travel: "Avignon → Pertuis : environ 1 h 15, selon la circulation.",
		faq: [
			{
				question: "Combien de temps à l’avance faut-il réserver à Pertuis ?",
				answer:
					"Un ou deux jours si possible, car je pars d’Avignon. Pour une arrivée à ITER ou un avion, prévenez-moi dès que vous avez vos horaires.",
			},
			{
				question: "Pouvez-vous récupérer un collègue à l’aéroport et le déposer à Cadarache ?",
				answer:
					"Oui. Envoyez-moi son nom, son numéro de vol et son téléphone. Je suis son vol et je l’attends à la sortie.",
			},
		],
		nearby: ["vtc-aix-en-provence", "vtc-apt-luberon", "transfert-aeroport-marseille", "vtc-cavaillon", "vtc-salon-de-provence"],
	},
	{
		slug: "vtc-apt-luberon",
		name: "Apt et le Luberon",
		title: "VTC Luberon : Apt, Gordes, Roussillon",
		description:
			"Chauffeur privé dans le Luberon : Apt, Gordes, Roussillon, Bonnieux, Rustrel. Transferts depuis Avignon TGV et l’aéroport de Marseille. Devis gratuit.",
		h1: "Chauffeur privé dans le Luberon : Apt, Gordes, Roussillon",
		intro:
			"Aucun train ne va jusqu’à Apt, et les villages perchés du Luberon se visitent mal en car. Je viens vous chercher à la gare d’Avignon TGV ou à l’aéroport et je vous dépose devant votre location.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Arriver dans le Luberon sans voiture",
				text: "Depuis Avignon TGV, comptez environ 50 minutes pour Gordes et un peu plus d’une heure pour Apt. Beaucoup de locations sont au bout d’un chemin que le GPS connaît mal : envoyez-moi la position exacte ou le numéro du propriétaire.",
			},
			{
				title: "Une journée entre ocres et villages perchés",
				text: "Le sentier des ocres à Roussillon, le Colorado provençal à Rustrel, l’abbaye de Sénanque, Gordes, Bonnieux : on peut en voir trois ou quatre dans la journée sans se presser. Vous choisissez les arrêts, je vous attends à chaque fois.",
			},
			{
				title: "Le marché d’Apt et les dîners au village",
				text: "Le samedi matin, le marché d’Apt est l’un des plus grands du coin. Le soir, les bonnes tables sont dans les villages et la route est étroite et sans éclairage. C’est le moment où l’on est content de ne pas conduire.",
			},
		],
		places: [
			"Apt",
			"Gordes et abbaye de Sénanque",
			"Roussillon et sentier des ocres",
			"Colorado provençal (Rustrel)",
			"Bonnieux et Lacoste",
			"Saint-Saturnin-lès-Apt",
		],
		travel: "Avignon → Apt : environ 1 heure. Avignon → Gordes : environ 50 minutes.",
		faq: [
			{
				question: "Y a-t-il une gare à Apt ?",
				answer:
					"Non, plus aucun train de voyageurs ne va à Apt. Les gares les plus pratiques sont Avignon TGV et Cavaillon, d’où je peux vous conduire jusqu’au village.",
			},
			{
				question: "Quand voir la lavande dans le Luberon ?",
				answer:
					"En général de mi-juin à mi-juillet, selon la météo. Les champs près de l’abbaye de Sénanque sont les plus connus. Allez-y tôt le matin, il y a moins de monde.",
			},
		],
		nearby: ["vtc-cavaillon", "vtc-l-isle-sur-la-sorgue", "vtc-pertuis", "vtc-gare-tgv-avignon", "transfert-aeroport-marseille"],
	},
	{
		slug: "vtc-bollene",
		name: "Bollène",
		title: "VTC Bollène, Tricastin et Valréas",
		description:
			"Chauffeur VTC à Bollène : site du Tricastin, gare, Valréas et l’Enclave des Papes, Avignon TGV, aéroports. Trajets pro et perso, devis gratuit.",
		h1: "Chauffeur VTC à Bollène et dans le nord Vaucluse",
		intro:
			"Bollène est tout au nord du Vaucluse, à la sortie de l’A7. Je vous y conduis pour un déplacement au Tricastin, ou je viens vous y chercher pour un train ou un avion.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Trajets vers le site du Tricastin",
				text: "Prestataires, auditeurs, équipes en mission : je fais le lien entre la gare d’Avignon TGV et le Tricastin, aux portes de Bollène. Si vous travaillez en horaires décalés, donnez-moi votre planning, je m’organise autour.",
			},
			{
				title: "Trains et avions depuis Bollène",
				text: "La gare de Bollène–La Croisière n’a que des TER. Pour un TGV, le plus simple est de rejoindre Avignon TGV, à environ 50 minutes. L’aéroport de Marseille est à environ 1 h 20 par l’autoroute.",
			},
			{
				title: "Valréas et l’Enclave des Papes",
				text: "Valréas est ce morceau de Vaucluse entouré par la Drôme. Il n’y a pas de gare, et depuis Avignon il faut un peu plus d’une heure. Je peux vous y conduire pour une visite de famille, un rendez-vous ou un week-end entre lavande et truffes.",
			},
		],
		places: [
			"Gare de Bollène–La Croisière",
			"Centre de Bollène",
			"Site nucléaire du Tricastin",
			"Valréas et l’Enclave des Papes",
			"Mondragon et Mornas",
			"Lapalud",
		],
		travel: "Avignon → Bollène : environ 40 minutes, selon la circulation.",
		faq: [
			{
				question: "Établissez-vous une facture pour les déplacements professionnels ?",
				answer:
					"Oui, pour chaque course. Indiquez le nom et l’adresse de l’entreprise dans la demande de devis.",
			},
			{
				question: "Allez-vous à Valréas depuis Avignon TGV ?",
				answer:
					"Oui, le trajet prend environ 1 h 15. Réservez à l’avance et donnez-moi votre numéro de train : je vous attends même s’il a du retard.",
			},
		],
		nearby: ["vtc-orange", "vtc-vaison-la-romaine", "vtc-bagnols-sur-ceze", "vtc-gare-tgv-avignon", "vtc-carpentras"],
	},
	{
		slug: "vtc-vaison-la-romaine",
		name: "Vaison-la-Romaine",
		title: "VTC Vaison-la-Romaine et mont Ventoux",
		description:
			"Chauffeur VTC à Vaison-la-Romaine : mont Ventoux, Gigondas, Dentelles de Montmirail, gares d’Orange et d’Avignon TGV. Devis gratuit.",
		h1: "Chauffeur VTC à Vaison-la-Romaine",
		intro:
			"Pas de gare à Vaison : il faut finir la route depuis Orange ou Avignon. Je vous récupère à la descente du train et je vous emmène à votre gîte, à votre hôtel ou à une fête de famille.",
		...CAR,
		department: "84",
		updated: UPDATED,
		sections: [
			{
				title: "Depuis la gare d’Orange ou d’Avignon TGV",
				text: "Depuis Avignon TGV, prévoyez environ 1 h de route. Depuis Orange, c’est moitié moins. Si vous avez le choix entre deux trains, envoyez-moi les horaires, je vous dirai lequel vous fait gagner du temps.",
			},
			{
				title: "Ventoux, Dentelles de Montmirail et Gigondas",
				text: "Vaison est un bon point de départ pour marcher dans les Dentelles, monter au Ventoux par Malaucène ou goûter les vins de Gigondas et de Rasteau. Je vous dépose au départ et je vous reprends à l’arrivée, même si ce n’est pas au même endroit.",
			},
			{
				title: "Vestiges romains, cité médiévale et festivals",
				text: "Le mardi matin, le marché remplit la ville. En juillet, Vaison Danses attire du monde au théâtre antique. Ces jours-là, arriver avec un chauffeur évite de tourner pour une place de parking.",
			},
		],
		places: [
			"Sites romains de Puymin et de la Villasse",
			"Cité médiévale",
			"Malaucène et mont Ventoux",
			"Gigondas, Séguret et Rasteau",
			"Dentelles de Montmirail",
			"Gare d’Orange",
		],
		travel: "Avignon → Vaison-la-Romaine : environ 55 minutes, selon la circulation.",
		faq: [
			{
				question: "Quelle est la gare la plus proche de Vaison-la-Romaine ?",
				answer:
					"Orange, à une trentaine de minutes, surtout desservie par des TER. Pour la plupart des TGV, descendez à Avignon TGV.",
			},
			{
				question: "Pouvez-vous transporter un vélo pour le Ventoux ?",
				answer:
					"Cela dépend du vélo et du nombre de passagers. Démonté et dans une housse, c’est souvent possible. Demandez-moi avant de réserver.",
			},
		],
		nearby: ["vtc-orange", "vtc-carpentras", "vtc-bollene", "vtc-gare-tgv-avignon", "vtc-sorgues"],
	},

	// ---------- Bouches-du-Rhône (13) ----------
	{
		slug: "vtc-chateaurenard",
		name: "Châteaurenard",
		title: "VTC Châteaurenard : gare TGV et aéroport",
		description:
			"Chauffeur VTC à Châteaurenard, Noves, Rognonas et Barbentane : Avignon TGV en 20 minutes, aéroport de Marseille, soirées. Devis gratuit.",
		h1: "Chauffeur VTC à Châteaurenard",
		intro:
			"Châteaurenard est juste de l’autre côté de la Durance, à 20 minutes d’Avignon et de sa gare TGV. Je viens vous prendre à domicile, sans que vous ayez à laisser votre voiture au parking de la gare.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Avignon TGV en 20 minutes",
				text: "Pour un aller-retour à Paris ou à Lyon, plusieurs jours de parking à la gare finissent par compter. Je vous dépose devant l’entrée le matin et je vous attends le soir, à l’heure du train. S’il est en retard, j’attends aussi.",
			},
			{
				title: "Marché d’intérêt national et entreprises",
				text: "Châteaurenard vit avec son grand marché de fruits et légumes, qui démarre très tôt. Acheteurs, producteurs ou visiteurs : je peux venir avant l’aube. Je dessers aussi les entreprises de Noves, d’Eyragues et de Rognonas.",
			},
			{
				title: "Fêtes, mariages et retours de nuit",
				text: "L’été, il y a une fête votive presque chaque semaine dans le nord des Alpilles. Prévoyez le retour avant de partir : on fixe une heure, et si la soirée se prolonge, vous m’envoyez un message.",
			},
		],
		places: [
			"Centre et tours du château",
			"Marché d’intérêt national (MIN)",
			"Noves",
			"Rognonas et Barbentane",
			"Eyragues et Graveson",
			"Gare d’Avignon TGV",
		],
		travel: "Avignon → Châteaurenard : environ 20 minutes, selon la circulation.",
		faq: [
			{
				question: "Y a-t-il un train pour Avignon depuis Châteaurenard ?",
				answer:
					"Non, il n’y a pas de gare de voyageurs à Châteaurenard. Il reste le car, la voiture ou un chauffeur. En VTC, Avignon TGV est à environ 20 minutes.",
			},
			{
				question: "Venez-vous aussi à Barbentane et à Graveson ?",
				answer:
					"Oui, ainsi qu’à Noves, Rognonas, Eyragues et Maillane. Ce sont des villages proches d’Avignon, je m’y rends facilement.",
			},
		],
		nearby: ["vtc-saint-remy-de-provence", "vtc-gare-tgv-avignon", "vtc-tarascon-beaucaire", "vtc-cavaillon", "vtc-avignon"],
	},
	{
		slug: "vtc-saint-remy-de-provence",
		name: "Saint-Rémy-de-Provence",
		title: "VTC Saint-Rémy-de-Provence et Alpilles",
		description:
			"Chauffeur privé à Saint-Rémy-de-Provence, Les Baux, Maussane et Eygalières. Transferts Avignon TGV et aéroport de Marseille. Devis gratuit.",
		h1: "Chauffeur privé à Saint-Rémy-de-Provence et dans les Alpilles",
		intro:
			"Saint-Rémy n’a pas de gare, mais Avignon TGV est à une demi-heure. Je vous attends sur place et je vous conduis à votre hôtel, à votre mas ou à votre table réservée aux Baux.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Depuis la gare TGV ou l’aéroport",
				text: "Comptez environ 30 minutes depuis Avignon TGV et environ 1 h depuis l’aéroport de Marseille. Les mas sont souvent isolés : envoyez-moi l’adresse et, si possible, un point sur la carte. On évite ainsi de chercher un portail dans le noir.",
			},
			{
				title: "Les Baux, Glanum et les Carrières des Lumières",
				text: "Les Baux-de-Provence et les Carrières des Lumières sont à un quart d’heure. En saison, le stationnement y est difficile et payant. À Saint-Rémy même, Glanum et Saint-Paul-de-Mausole, où Van Gogh a été soigné, sont à deux pas l’un de l’autre.",
			},
			{
				title: "Mariages et séjours dans les Alpilles",
				text: "Vous organisez un mariage dans un domaine à Eygalières, à Maussane ou à Fontvieille ? Donnez-moi la liste des trajets : témoins, parents, retours après minuit. Je vous dis franchement ce que je peux couvrir avec une seule berline.",
			},
		],
		places: [
			"Centre de Saint-Rémy",
			"Glanum et Saint-Paul-de-Mausole",
			"Les Baux-de-Provence et Carrières des Lumières",
			"Maussane-les-Alpilles",
			"Eygalières",
			"Fontvieille",
		],
		travel: "Avignon → Saint-Rémy-de-Provence : environ 30 minutes, selon la circulation.",
		faq: [
			{
				question: "Comment aller d’Avignon TGV à Saint-Rémy-de-Provence ?",
				answer:
					"En voiture, le trajet prend environ 30 minutes. Si vous réservez, je vous attends à la sortie de la gare et on part directement.",
			},
			{
				question: "Quel jour a lieu le marché de Saint-Rémy ?",
				answer:
					"Le mercredi matin, dans toute la vieille ville. Venez tôt en été : à partir de 10 h, il devient difficile de circuler autour du centre.",
			},
		],
		nearby: ["vtc-chateaurenard", "vtc-tarascon-beaucaire", "vtc-arles", "vtc-cavaillon", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-tarascon-beaucaire",
		name: "Tarascon et Beaucaire",
		title: "VTC Tarascon et Beaucaire",
		description:
			"Chauffeur VTC à Tarascon et Beaucaire : gare de Tarascon, Avignon TGV, Nîmes, Arles et aéroports. De jour comme de nuit, devis gratuit.",
		h1: "Chauffeur VTC à Tarascon et Beaucaire",
		intro:
			"Deux villes, deux départements, un seul pont. Que vous soyez côté Tarascon ou côté Beaucaire, Avignon, Nîmes et Arles sont à une demi-heure environ. Je viens vous chercher sur la rive qui vous arrange.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Gare de Tarascon et Avignon TGV",
				text: "La gare de Tarascon est pratique pour Arles, Nîmes ou Avignon en TER. Pour un TGV vers Paris ou Lyon, je vous conduis directement à Avignon TGV en moins de 30 minutes, sans correspondance à attraper.",
			},
			{
				title: "Aéroports : trois choix possibles",
				text: "Depuis Tarascon, l’aéroport de Nîmes-Garons est le plus proche. Marseille et Montpellier sont un peu plus loin, mais proposent bien plus de vols. Dites-moi votre heure de décollage et je vous donne une heure de départ réaliste.",
			},
			{
				title: "Fêtes de la Tarasque et Estivales de Beaucaire",
				text: "Fin juin à Tarascon, en juillet à Beaucaire, les centres-villes ferment aux voitures et la fête dure tard. Je vous laisse à la limite du périmètre et on convient d’un point de rendez-vous facile à retrouver.",
			},
		],
		places: [
			"Gare de Tarascon",
			"Château du roi René",
			"Beaucaire, port et centre ancien",
			"Abbaye Saint-Michel de Frigolet",
			"Boulbon et Vallabrègues",
			"Aéroport de Nîmes-Garons",
		],
		travel: "Avignon → Tarascon ou Beaucaire : environ 30 minutes, selon la circulation.",
		faq: [
			{
				question: "Le prix change-t-il selon que je pars de Tarascon ou de Beaucaire ?",
				answer:
					"Très peu, les deux villes se touchent. Le devis est calculé depuis votre adresse exacte, et il ne bouge plus ensuite.",
			},
			{
				question: "Allez-vous de Beaucaire à Nîmes ?",
				answer:
					"Oui, pour une gare, un rendez-vous ou une soirée aux Arènes. Comptez une petite demi-heure, un peu plus aux heures de pointe.",
			},
		],
		nearby: ["vtc-arles", "vtc-saint-remy-de-provence", "vtc-nimes", "vtc-chateaurenard", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-salon-de-provence",
		name: "Salon-de-Provence",
		title: "VTC Salon-de-Provence : aéroport, gare TGV",
		description:
			"Chauffeur VTC à Salon-de-Provence, Pélissanne et Lançon : aéroport de Marseille en 35 minutes, gares TGV, École de l’air. Devis gratuit.",
		h1: "Chauffeur VTC à Salon-de-Provence",
		intro:
			"Salon est au croisement de l’A7 et de l’A54, entre Avignon, Aix, Arles et Marseille. Quelle que soit la direction, je viens vous chercher et vous connaissez le prix avant de monter.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "L’aéroport de Marseille en 35 minutes",
				text: "C’est le trajet le plus simple depuis Salon : l’autoroute, puis Marignane. Même avec un vol à 6 h, vous n’avez pas à passer la nuit sur place. Je viens vous prendre et je vous dépose devant le bon terminal.",
			},
			{
				title: "Avignon TGV ou Aix TGV ?",
				text: "Salon se trouve entre les deux gares. Selon l’heure et le jour, l’une peut avoir un train plus direct ou moins cher. Comparez les deux avant d’acheter votre billet : je vous emmène à l’une comme à l’autre.",
			},
			{
				title: "École de l’air, Empéri et visites",
				text: "Cérémonie à l’École de l’air et de l’espace, visite d’une savonnerie, soirée au château de l’Empéri : je vous dépose au plus près. Les jours de cérémonie sur la base, prévoyez du temps pour le contrôle à l’entrée.",
			},
		],
		places: [
			"Gare de Salon-de-Provence",
			"Château de l’Empéri et centre-ville",
			"École de l’air et de l’espace",
			"Pélissanne",
			"Lançon-Provence et La Fare-les-Oliviers",
			"Zone logistique de Grans-Miramas",
		],
		travel: "Avignon → Salon-de-Provence : environ 45 minutes, selon la circulation.",
		faq: [
			{
				question: "Combien de temps entre Salon et l’aéroport Marseille Provence ?",
				answer:
					"Environ 35 minutes. Entre 7 h et 9 h, l’approche de Marignane est plus lente, j’ajoute alors une vingtaine de minutes.",
			},
			{
				question: "Pouvez-vous prendre quelqu’un à Pélissanne et un autre passager à Salon ?",
				answer:
					"Oui, les deux villes sont voisines. Indiquez les deux adresses dans le message pour que l’arrêt soit compté dès le départ.",
			},
		],
		nearby: ["vtc-istres-miramas", "vtc-aix-en-provence", "transfert-aeroport-marseille", "vtc-arles", "vtc-cavaillon"],
	},
	{
		slug: "vtc-istres-miramas",
		name: "Istres et Miramas",
		title: "VTC Istres, Miramas et Fos-sur-Mer",
		description:
			"Chauffeur VTC à Istres, Miramas et Fos-sur-Mer : base aérienne 125, zone industrielle, Village des Marques, aéroport de Marseille. Devis gratuit.",
		h1: "Chauffeur VTC à Istres, Miramas et Fos-sur-Mer",
		intro:
			"Entre la base aérienne d’Istres, les usines de Fos et les entrepôts de Miramas, beaucoup de gens viennent ici pour le travail et sans voiture. Je vous récupère au train ou à l’avion et je vous dépose sur site.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Base aérienne 125 et entreprises de l’aéronautique",
				text: "La base d’Istres-Le Tubé et les industriels installés autour reçoivent des visiteurs toute l’année. L’accès est filtré : je vous dépose au poste d’entrée. Ayez votre pièce d’identité et le nom de votre contact sous la main.",
			},
			{
				title: "Zone industrielle de Fos-sur-Mer",
				text: "La zone est immense et les adresses y sont peu claires. Envoyez-moi le nom de l’entreprise et le numéro de la porte ou du terminal. Pour des équipes en horaires postés, on peut prévoir l’aller et le retour sur plusieurs jours.",
			},
			{
				title: "Village des Marques et gare de Miramas",
				text: "Le Village des Marques de Miramas est à une petite heure d’Avignon. Je vous y laisse le temps de vos achats et je reviens avec un coffre vide. La gare de Miramas, elle, est bien reliée à Marseille et à Avignon en TER.",
			},
		],
		places: [
			"Base aérienne 125 d’Istres",
			"Centre d’Istres et étang de l’Olivier",
			"Gare de Miramas",
			"Village des Marques de Miramas",
			"Zone industrialo-portuaire de Fos-sur-Mer",
			"Miramas-le-Vieux",
		],
		travel: "Avignon → Miramas : environ 1 heure. Avignon → Istres : environ 1 h 05.",
		faq: [
			{
				question: "Combien de temps entre l’aéroport de Marseille et Istres ?",
				answer:
					"Environ 45 minutes. Pour Fos-sur-Mer, la durée est proche, mais elle dépend beaucoup de l’entrée de la zone où vous allez.",
			},
			{
				question: "Proposez-vous des trajets réguliers pour une équipe ?",
				answer:
					"Oui, dans la limite des places de la berline. Donnez-moi les dates, les horaires et le nombre de personnes, je vous réponds avec un devis global.",
			},
		],
		nearby: ["vtc-salon-de-provence", "vtc-martigues", "vtc-arles", "transfert-aeroport-marseille", "vtc-vitrolles-marignane"],
	},
	{
		slug: "vtc-martigues",
		name: "Martigues",
		title: "VTC Martigues, Port-de-Bouc, Côte Bleue",
		description:
			"Chauffeur VTC à Martigues, Port-de-Bouc et Châteauneuf-les-Martigues : aéroport de Marseille en 30 minutes, Lavéra, plages. Devis gratuit.",
		h1: "Chauffeur VTC à Martigues et Port-de-Bouc",
		intro:
			"À Martigues, l’aéroport est à une demi-heure mais les transports en commun ne roulent pas à toute heure. Réservez un trajet direct depuis chez vous, votre hôtel ou votre lieu de travail.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Aller à l’aéroport ou à Aix TGV",
				text: "Le viaduc de Martigues est un point noir le matin et le soir. Je surveille le trafic avant de partir et je vous propose une heure qui tient compte des bouchons. En temps normal, l’aéroport est à environ 30 minutes.",
			},
			{
				title: "Lavéra et les sites pétrochimiques",
				text: "Vous venez pour un chantier, un arrêt technique ou un audit à Lavéra ? Je fais le trajet depuis la gare ou l’aéroport. Précisez le portail d’accès et l’heure de l’accueil sécurité, qui commence souvent tôt.",
			},
			{
				title: "L’Île, les canaux et les plages",
				text: "Le quartier de L’Île et ses canaux se visitent à pied, il suffit d’être déposé au bon endroit. L’été, je vais aussi jusqu’à Carro, La Couronne et Sausset-les-Pins, où trouver une place l’après-midi relève de la chance.",
			},
		],
		places: [
			"L’Île, Ferrières et Jonquières",
			"Gare de Martigues",
			"Lavéra",
			"Port-de-Bouc",
			"Châteauneuf-les-Martigues",
			"Carro, La Couronne et Sausset-les-Pins",
		],
		travel: "Avignon → Martigues : environ 1 h 20, selon la circulation.",
		faq: [
			{
				question: "Venez-vous d’Avignon pour une course à Martigues ?",
				answer:
					"Oui, sur réservation. Pour que le trajet reste intéressant, c’est surtout adapté aux longues distances, aux aéroports et aux allers-retours.",
			},
			{
				question: "Desservez-vous Port-de-Bouc et Châteauneuf-les-Martigues ?",
				answer:
					"Oui, les deux. Châteauneuf est même sur la route de l’aéroport, on peut donc y prendre un deuxième passager facilement.",
			},
		],
		nearby: ["vtc-istres-miramas", "vtc-vitrolles-marignane", "transfert-aeroport-marseille", "vtc-marseille", "vtc-salon-de-provence"],
	},
	{
		slug: "vtc-vitrolles-marignane",
		name: "Vitrolles et Marignane",
		title: "VTC Vitrolles et Marignane : aéroport",
		description:
			"Chauffeur VTC à Vitrolles, Marignane, Rognac et Berre : aéroport, hôtels, Airbus Helicopters, Plan de Campagne, trajets vers Avignon. Devis gratuit.",
		h1: "Chauffeur VTC à Vitrolles et Marignane",
		intro:
			"L’aéroport Marseille Provence est à Marignane, et la plupart de ses hôtels sont à Vitrolles. Vous atterrissez ici et vous allez plus loin en Provence ? Je vous prends à la sortie du terminal ou de l’hôtel.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "De Marignane vers Avignon et le Vaucluse",
				text: "Après un vol tardif, il n’y a plus beaucoup de trains depuis la gare de Vitrolles-Aéroport, et aucun ne vous dépose devant chez vous. En voiture, Avignon est à environ 1 h. Je vous attends aux arrivées.",
			},
			{
				title: "Airbus Helicopters et zones d’activités",
				text: "Le siège d’Airbus Helicopters est à Marignane, et des centaines d’entreprises sont installées aux Estroublans et à l’Anjoly, à Vitrolles. Je conduis vos visiteurs entre l’avion, l’hôtel et la réunion, y compris pour un aller-retour dans la journée.",
			},
			{
				title: "Autour de l’étang : Rognac, Berre, Gignac",
				text: "Rognac, Berre-l’Étang, Gignac-la-Nerthe et Les Pennes-Mirabeau sont tout proches. Je peux vous y prendre pour un train à Aix TGV, un départ en croisière à Marseille ou un week-end en Provence.",
			},
		],
		places: [
			"Aéroport Marseille Provence",
			"Hôtels de l’aéroport",
			"Airbus Helicopters",
			"Zones des Estroublans et de l’Anjoly",
			"Plan de Campagne",
			"Rognac, Berre-l’Étang et Gignac-la-Nerthe",
		],
		travel: "Avignon → Vitrolles ou Marignane : environ 1 heure, selon la circulation.",
		faq: [
			{
				question: "Où se retrouve-t-on à l’aéroport ?",
				answer:
					"À la sortie des arrivées de votre terminal. On s’échange nos numéros à la réservation, vous pouvez donc m’appeler dès que vous avez vos bagages.",
			},
			{
				question: "Mon vol arrive après minuit, êtes-vous disponible ?",
				answer:
					"Oui, à condition d’avoir réservé. Je suis l’avancée du vol, donc un retard ne pose pas de problème et ne change pas le prix.",
			},
		],
		nearby: ["transfert-aeroport-marseille", "vtc-marseille", "vtc-aix-en-provence", "vtc-martigues", "vtc-salon-de-provence"],
	},
	{
		slug: "vtc-aubagne",
		name: "Aubagne",
		title: "VTC Aubagne : chauffeur privé, trajets longs",
		description:
			"Chauffeur VTC à Aubagne et Auriol : aéroport de Marseille, gare Saint-Charles, zone des Paluds, trajets vers Avignon. Prix fixé à l’avance.",
		h1: "Chauffeur VTC à Aubagne",
		intro:
			"Aubagne est à l’est de Marseille, à environ 1 h 30 d’Avignon. J’y vais sur réservation, pour des trajets longs : aéroport, gare, déplacement professionnel ou retour vers le Vaucluse.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Aéroport et gare Saint-Charles",
				text: "Pour rejoindre l’aéroport depuis Aubagne, il faut contourner ou traverser Marseille. Sans bouchon, le trajet dure environ 45 minutes. Aux heures de bureau, il peut presque doubler, alors je prends large.",
			},
			{
				title: "Zone des Paluds et rendez-vous professionnels",
				text: "La zone des Paluds est l’une des plus grandes zones d’activités du département. Vous avez plusieurs rendez-vous dans la journée, à Aubagne, à Gémenos puis à Marseille ? Je reste avec vous d’un lieu à l’autre.",
			},
			{
				title: "Sur les traces de Pagnol, et la Légion étrangère",
				text: "Maison natale de Marcel Pagnol, ateliers de santons, musée de la Légion étrangère : Aubagne vaut le détour. Pour les cérémonies de la Légion, comme Camerone fin avril, arrivez tôt, les abords sont vite fermés.",
			},
		],
		places: [
			"Gare d’Aubagne",
			"Zone d’activités des Paluds",
			"Quartier Viénot et musée de la Légion étrangère",
			"Maison natale de Marcel Pagnol",
			"Gémenos",
			"Auriol et Roquevaire",
		],
		travel: "Avignon → Aubagne : environ 1 h 30, selon la circulation.",
		faq: [
			{
				question: "Peut-on réserver un chauffeur pour toute une journée à Aubagne et Marseille ?",
				answer:
					"Oui, on parle alors de mise à disposition. Donnez-moi l’heure de début, l’heure de fin et les étapes : le devis couvre toute la journée.",
			},
			{
				question: "Allez-vous d’Aubagne à Avignon TGV ?",
				answer:
					"Oui, mais regardez d’abord les trains au départ de Marseille Saint-Charles, qui est bien plus près. Si Avignon reste la meilleure option, je vous y emmène.",
			},
		],
		nearby: ["vtc-marseille", "vtc-la-ciotat-cassis", "vtc-aix-en-provence", "transfert-aeroport-marseille", "vtc-toulon"],
	},
	{
		slug: "vtc-la-ciotat-cassis",
		name: "La Ciotat et Cassis",
		title: "VTC Cassis et La Ciotat : calanques",
		description:
			"Chauffeur VTC à Cassis et La Ciotat : calanques, port, chantier naval, aéroport de Marseille. Journée au bord de l’eau depuis Avignon. Devis gratuit.",
		h1: "Chauffeur VTC à Cassis et La Ciotat",
		intro:
			"Passer la journée dans les calanques sans chercher de parking, c’est possible. Je vous emmène d’Avignon ou de l’aéroport jusqu’au port de Cassis ou de La Ciotat, et je vous ramène le soir.",
		...CAR,
		department: "13",
		updated: UPDATED,
		sections: [
			{
				title: "Cassis et les calanques sans la voiture",
				text: "En été, les parkings de Cassis affichent souvent complet dès la matinée et l’accès au port est limité. Je vous dépose au plus près. Vérifiez aussi l’accès aux massifs la veille : certains jours, le risque d’incendie les fait fermer.",
			},
			{
				title: "La Ciotat : port, chantier naval et plages",
				text: "Le chantier naval de La Ciotat répare de très grands yachts et reçoit des équipages du monde entier. Je peux les conduire à l’aéroport ou à la gare, avec leurs sacs. Côté ville, demandez-moi l’Eden Théâtre ou la calanque de Figuerolles.",
			},
			{
				title: "Les gares sont loin du centre",
				text: "À Cassis comme à La Ciotat, la gare est à plusieurs kilomètres du port. Avec des valises et 30 degrés, la marche n’est pas une bonne idée. Prévoyez votre trajet jusqu’au bout avant de prendre le train.",
			},
		],
		places: [
			"Port de Cassis",
			"Calanques de Port-Miou et d’En-Vau (accès)",
			"Route des Crêtes",
			"Vieux-Port et chantier naval de La Ciotat",
			"Calanque de Figuerolles",
			"Gares de Cassis et de La Ciotat",
		],
		travel: "Avignon → Cassis ou La Ciotat : environ 1 h 35, selon la circulation.",
		faq: [
			{
				question: "Peut-on faire Avignon–Cassis dans la journée ?",
				answer:
					"Oui. En partant vers 8 h, vous êtes au port en milieu de matinée et vous repartez en fin d’après-midi. L’aller et le retour sont dans le même devis.",
			},
			{
				question: "Pouvez-vous passer par la route des Crêtes ?",
				answer:
					"Oui, quand elle est ouverte. Elle relie Cassis à La Ciotat avec une vue superbe, mais elle ferme en cas de vent fort ou de risque d’incendie.",
			},
		],
		nearby: ["vtc-marseille", "vtc-aubagne", "vtc-sanary-bandol", "transfert-aeroport-marseille", "vtc-toulon"],
	},

	// ---------- Var (83) ----------
	{
		slug: "vtc-toulon",
		name: "Toulon",
		title: "VTC Avignon–Toulon : port, gare, base navale",
		description:
			"Chauffeur VTC entre Avignon et Toulon : ferries pour la Corse, base navale, gare, La Seyne, Six-Fours, La Garde. Trajet direct, devis gratuit.",
		h1: "Chauffeur VTC entre Avignon et Toulon",
		intro:
			"Il faut environ 2 h pour aller d’Avignon à Toulon. Pour un ferry, une affectation à la base navale ou un rendez-vous, vous faites la route assis à l’arrière, sans correspondance à Marseille.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "Prendre le ferry pour la Corse",
				text: "Les bateaux partent du port de commerce, en plein centre-ville. L’embarquement ferme bien avant l’heure affichée sur le billet, surtout l’été. Donnez-moi l’heure limite indiquée par la compagnie et je cale le départ dessus.",
			},
			{
				title: "Base navale et entreprises de défense",
				text: "Militaires, familles et prestataires ont souvent beaucoup de bagages et des horaires fixes. Je vous dépose à la porte de la base que vous m’indiquez. Pour un retour de mission, je m’adapte si la date bouge.",
			},
			{
				title: "La Seyne, Six-Fours, La Garde, La Valette",
				text: "L’agglomération est étendue, et le tunnel de Toulon sature aux heures de pointe. Précisez bien la commune dans votre demande : entre La Seyne et La Garde, il peut y avoir une demi-heure d’écart.",
			},
		],
		places: [
			"Port de Toulon (ferries)",
			"Gare de Toulon",
			"Base navale",
			"Stade Mayol et Zénith",
			"La Seyne-sur-Mer et Six-Fours-les-Plages",
			"La Garde, La Valette-du-Var et Ollioules",
		],
		travel: "Avignon → Toulon : environ 2 heures, selon la circulation.",
		faq: [
			{
				question: "Combien de temps avant le ferry faut-il quitter Avignon ?",
				answer:
					"Prévoyez environ 4 h avant le départ du bateau : 2 h de route, une marge pour le trafic et le temps d’embarquer. En août, je conseille d’en ajouter une de plus.",
			},
			{
				question: "Pouvez-vous nous emmener voir un match à Mayol ?",
				answer:
					"Oui, avec le retour après le match. Le stade est au bord du port et le quartier est vite bloqué, on se donne donc rendez-vous un peu plus loin.",
			},
		],
		nearby: ["vtc-hyeres", "vtc-sanary-bandol", "vtc-la-ciotat-cassis", "vtc-aubagne", "vtc-brignoles-saint-maximin"],
	},
	{
		slug: "vtc-hyeres",
		name: "Hyères",
		title: "VTC Hyères : aéroport, Giens, Porquerolles",
		description:
			"Chauffeur VTC vers Hyères : embarquement pour Porquerolles à la Tour Fondue, aéroport Toulon-Hyères, Giens, La Londe. Devis gratuit.",
		h1: "Chauffeur VTC vers Hyères et la presqu’île de Giens",
		intro:
			"Porquerolles commence par un bateau à prendre à l’heure. Je vous emmène d’Avignon, d’Aix ou de l’aéroport de Marseille jusqu’à l’embarcadère de la Tour Fondue, avec vos valises.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "La Tour Fondue et le bateau pour Porquerolles",
				text: "L’embarcadère est au bout de la presqu’île de Giens, sur une route unique qui bouchonne tout l’été. Réservez votre traversée à l’avance et prévoyez d’arriver tôt. Les voitures des visiteurs restent sur le continent, autant venir sans la vôtre.",
			},
			{
				title: "Aéroport de Toulon-Hyères",
				text: "Cet aéroport est petit et pratique, avec peu de lignes et davantage de vols l’été. Si vous y atterrissez pour continuer vers la Provence, je vous attends à la sortie. Avignon est à un peu plus de 2 h.",
			},
			{
				title: "La Londe, La Crau et Carqueiranne",
				text: "Locations de vacances, domaines viticoles de La Londe-les-Maures, villas de Carqueiranne : je vous dépose à la bonne adresse. Le jour des arrivées, le samedi, la route est longue, mieux vaut partir le matin.",
			},
		],
		places: [
			"Embarcadère de la Tour Fondue",
			"Aéroport de Toulon-Hyères",
			"Presqu’île de Giens",
			"Gare d’Hyères et vieille ville",
			"La Londe-les-Maures",
			"La Crau et Carqueiranne",
		],
		travel: "Avignon → Hyères : environ 2 h 10, selon la circulation.",
		faq: [
			{
				question: "À quelle heure partir d’Avignon pour un bateau à 11 h ?",
				answer:
					"Vers 7 h 30 hors saison, plus tôt en juillet et en août. Il y a environ 2 h 10 de route, puis la file d’attente pour monter à bord.",
			},
			{
				question: "Pouvez-vous revenir nous chercher à la fin du séjour ?",
				answer:
					"Oui, on note les deux dates dès la réservation. Donnez-moi l’heure du bateau de retour, je vous attends au débarcadère.",
			},
		],
		nearby: ["vtc-toulon", "vtc-saint-tropez", "vtc-sanary-bandol", "vtc-brignoles-saint-maximin", "vtc-draguignan"],
	},
	{
		slug: "vtc-sanary-bandol",
		name: "Sanary et Bandol",
		title: "VTC Bandol, Sanary et circuit Paul Ricard",
		description:
			"Chauffeur VTC vers Bandol, Sanary, Saint-Cyr et le circuit Paul Ricard au Castellet. Trajets depuis Avignon, Marseille et l’aéroport. Devis gratuit.",
		h1: "Chauffeur VTC vers Bandol, Sanary et Le Castellet",
		intro:
			"Une course au Castellet, un week-end à Sanary, une dégustation à Bandol : l’ouest du Var est à moins de 2 h d’Avignon. Je vous y conduis et je reviens vous prendre quand vous voulez.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "Jours de course au circuit Paul Ricard",
				text: "Le circuit est sur un plateau au-dessus du Castellet, avec peu de routes pour y monter. Les jours d’épreuve, comme le Bol d’Or en septembre, la file commence loin en bas. On part tôt et on choisit à l’avance où se retrouver le soir.",
			},
			{
				title: "Les domaines de Bandol",
				text: "Les vignes de l’appellation s’étendent autour de La Cadière, du Castellet et de Saint-Cyr. Deux ou trois domaines dans la journée, c’est un bon rythme. Je m’occupe de la route, vous pouvez goûter sans arrière-pensée.",
			},
			{
				title: "Sanary, Bandol et Saint-Cyr au bord de l’eau",
				text: "Le marché du mercredi à Sanary est très fréquenté et le stationnement près du port devient impossible. Je vous dépose sur le quai. Même chose à Bandol en plein été, et à Saint-Cyr pour la plage des Lecques.",
			},
		],
		places: [
			"Port de Sanary-sur-Mer",
			"Port et gare de Bandol",
			"Circuit Paul Ricard (Le Castellet)",
			"Saint-Cyr-sur-Mer et Les Lecques",
			"Le Beausset",
			"La Cadière-d’Azur",
		],
		travel: "Avignon → Bandol ou Sanary : environ 1 h 50, selon la circulation.",
		faq: [
			{
				question: "Pouvez-vous nous attendre pendant une journée au circuit ?",
				answer:
					"Oui, soit j’attends, soit je reviens à une heure fixée. Dites-moi l’heure de fin de la dernière course, on évite ainsi la grosse sortie.",
			},
			{
				question: "Allez-vous au Castellet depuis l’aéroport de Marseille ?",
				answer:
					"Oui, le trajet prend un peu plus d’une heure. C’est pratique pour les équipes et les invités qui arrivent en avion.",
			},
		],
		nearby: ["vtc-toulon", "vtc-la-ciotat-cassis", "vtc-aubagne", "vtc-hyeres", "transfert-aeroport-marseille"],
	},
	{
		slug: "vtc-brignoles-saint-maximin",
		name: "Brignoles et Saint-Maximin",
		title: "VTC Brignoles et Saint-Maximin",
		description:
			"Chauffeur VTC à Brignoles et Saint-Maximin-la-Sainte-Baume : gares TGV, aéroport de Marseille, basilique, Sainte-Baume. Devis gratuit.",
		h1: "Chauffeur VTC à Brignoles et Saint-Maximin",
		intro:
			"Dans le centre du Var, on roule beaucoup faute de train : ni Brignoles ni Saint-Maximin n’ont de gare de voyageurs. Je vous conduis jusqu’à Aix TGV, à l’aéroport ou directement à Avignon.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "La gare ou l’aéroport le plus logique",
				text: "Par l’A8, l’aéroport de Marseille est à environ 1 h de Saint-Maximin. Pour un train, regardez d’abord Aix TGV, qui est sur la même route. Envoyez-moi vos horaires et je vous dis si la correspondance est jouable.",
			},
			{
				title: "La basilique et la Sainte-Baume",
				text: "La basilique de Saint-Maximin est le plus grand édifice gothique de Provence. Beaucoup de visiteurs montent ensuite à la grotte de Marie-Madeleine, dans la Sainte-Baume. Je vous attends au départ du sentier, comptez deux bonnes heures à pied aller-retour.",
			},
			{
				title: "Abbayes et vignobles autour de Brignoles",
				text: "L’abbaye du Thoronet, celle de La Celle et les domaines des Coteaux Varois se visitent bien en une journée. C’est aussi un secteur de mariages. Pour un groupe, je peux faire plusieurs rotations entre l’hôtel et le domaine.",
			},
		],
		places: [
			"Centre de Brignoles",
			"Basilique de Saint-Maximin",
			"Massif de la Sainte-Baume",
			"Abbaye de La Celle",
			"Abbaye du Thoronet",
			"Tourves et Rougiers",
		],
		travel: "Avignon → Saint-Maximin : environ 1 h 30. Avignon → Brignoles : environ 1 h 40.",
		faq: [
			{
				question: "Quelle gare TGV est la plus proche de Saint-Maximin ?",
				answer:
					"Aix-en-Provence TGV, à moins d’une heure par l’A8. Depuis Brignoles, Toulon ou Les Arcs-Draguignan peuvent aussi convenir selon votre destination.",
			},
			{
				question: "Prenez-vous les animaux pour un long trajet ?",
				answer:
					"Oui, ils sont acceptés. Prévenez-moi à la réservation et précisez la taille de l’animal. Sur une longue route, on fait une pause.",
			},
		],
		nearby: ["vtc-aix-en-provence", "vtc-draguignan", "vtc-toulon", "vtc-aubagne", "transfert-aeroport-marseille"],
	},
	{
		slug: "vtc-draguignan",
		name: "Draguignan",
		title: "VTC Draguignan : gare des Arcs, écoles militaires",
		description:
			"Chauffeur VTC à Draguignan : gare Les Arcs-Draguignan, écoles militaires, Le Muy, Lorgues, Vidauban, gorges du Verdon. Devis gratuit.",
		h1: "Chauffeur VTC à Draguignan et en Dracénie",
		intro:
			"La gare qui porte le nom de Draguignan est en fait aux Arcs, à une dizaine de kilomètres. Pour le dernier bout de route ou pour un trajet complet depuis Avignon, réservez et je m’organise.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "Écoles militaires et camp de Canjuers",
				text: "Stage, mutation, cérémonie de fin de formation : les écoles militaires de Draguignan font venir des familles de toute la France. Je vous conduis jusqu’au quartier Bonaparte. Pour Canjuers, vérifiez avant de partir où se fait l’accueil.",
			},
			{
				title: "Longs trajets vers la Provence et l’aéroport",
				text: "Avignon est à environ 2 h 15 et l’aéroport de Marseille à environ 1 h 45, presque entièrement par l’A8. C’est une distance où l’on apprécie de pouvoir travailler ou dormir. On s’arrête quand vous le souhaitez.",
			},
			{
				title: "Lorgues, Le Muy, Vidauban et le Verdon",
				text: "Le marché de Lorgues le mardi, les domaines viticoles de Vidauban, l’entrée des gorges du Verdon à Comps : le secteur est vaste et peu desservi. Regroupez vos visites sur une journée, le trajet depuis Avignon en vaut alors la peine.",
			},
		],
		places: [
			"Centre de Draguignan",
			"Gare des Arcs-Draguignan",
			"Écoles militaires de Draguignan",
			"Lorgues",
			"Le Muy et Vidauban",
			"Le Luc",
		],
		travel: "Avignon → Draguignan : environ 2 h 15, selon la circulation.",
		faq: [
			{
				question: "Est-ce raisonnable de réserver un chauffeur basé à Avignon pour Draguignan ?",
				answer:
					"Oui pour un trajet entre les deux villes ou vers un aéroport. Pour une petite course dans Draguignan même, un chauffeur local sera plus adapté, et je vous le dirai.",
			},
			{
				question: "Combien de passagers pouvez-vous emmener à une cérémonie ?",
				answer:
					"Cela dépend des places de la berline et des bagages. Dites-moi combien vous êtes, enfants compris, et je vous confirme avant tout engagement.",
			},
		],
		nearby: ["vtc-frejus-saint-raphael", "vtc-brignoles-saint-maximin", "vtc-saint-tropez", "vtc-toulon", "vtc-hyeres"],
	},
	{
		slug: "vtc-frejus-saint-raphael",
		name: "Fréjus et Saint-Raphaël",
		title: "VTC Avignon–Fréjus–Saint-Raphaël",
		description:
			"Chauffeur VTC entre Avignon et Fréjus, Saint-Raphaël ou Roquebrune-sur-Argens. Vacances, gare, mariage : trajet direct, prix fixé à l’avance.",
		h1: "Chauffeur VTC vers Fréjus et Saint-Raphaël",
		intro:
			"Un peu plus de 200 kilomètres séparent Avignon de Saint-Raphaël. Pour partir en vacances avec des enfants et des valises, ou pour aider un parent à voyager, un trajet sans changement simplifie tout.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "Départs en vacances, de porte à porte",
				text: "Je charge les bagages chez vous et je vous dépose devant la location ou le camping. J’ai un siège enfant, et on fait une pause en route. Les samedis de juillet et d’août, l’A8 est chargée dès 9 h : partir à l’aube change la journée.",
			},
			{
				title: "Gare de Saint-Raphaël-Valescure",
				text: "La gare est en plein centre et reçoit des TGV toute l’année. Si votre train est supprimé ou si vous avez raté la correspondance, appelez-moi. Je vous dis honnêtement si je peux venir et en combien de temps.",
			},
			{
				title: "Roquebrune, l’Esterel et les ports",
				text: "Port-Fréjus, le port Santa Lucia, Les Issambres, Agay et la corniche de l’Esterel : je vous dépose à la bonne entrée. Pour un mariage ou un séminaire sur la côte, on peut aussi prévoir le retour tard dans la nuit.",
			},
		],
		places: [
			"Gare de Saint-Raphaël-Valescure",
			"Port-Fréjus et centre historique",
			"Port Santa Lucia",
			"Roquebrune-sur-Argens et Les Issambres",
			"Agay et corniche de l’Esterel",
			"Campings de Fréjus",
		],
		travel: "Avignon → Fréjus ou Saint-Raphaël : environ 2 h 20, selon la circulation.",
		faq: [
			{
				question: "Le trajet Avignon–Saint-Raphaël est-il possible de nuit ?",
				answer:
					"Oui, et c’est souvent plus rapide. Réservez quelques jours à l’avance pour un départ de nuit, que je puisse m’organiser et être reposé.",
			},
			{
				question: "Peut-on s’arrêter en route, à Aix par exemple ?",
				answer:
					"Oui. Un arrêt prévu dès la réservation est compris dans le devis : un déjeuner à Aix, une visite, ou quelqu’un à récupérer.",
			},
		],
		nearby: ["vtc-saint-tropez", "vtc-draguignan", "vtc-hyeres", "vtc-brignoles-saint-maximin", "vtc-toulon"],
	},
	{
		slug: "vtc-saint-tropez",
		name: "Saint-Tropez",
		title: "VTC Saint-Tropez et Sainte-Maxime",
		description:
			"Chauffeur privé vers Saint-Tropez, Sainte-Maxime, Cogolin et Ramatuelle, depuis Avignon ou l’aéroport de Marseille. Devis gratuit.",
		h1: "Chauffeur privé vers le golfe de Saint-Tropez",
		intro:
			"Il n’y a pas de gare à Saint-Tropez, et la route du golfe est connue pour ses bouchons. Je vous y emmène depuis Avignon, Aix ou l’aéroport de Marseille, en choisissant l’heure qui vous fait perdre le moins de temps.",
		...CAR,
		department: "83",
		updated: UPDATED,
		sections: [
			{
				title: "Choisir la bonne heure pour arriver",
				text: "En été, les derniers kilomètres entre Sainte-Maxime et Saint-Tropez peuvent prendre plus d’une heure. En arrivant avant 9 h ou après 21 h, vous roulez presque normalement. Si votre horaire est imposé, je peux vous déposer à Sainte-Maxime pour finir en bateau.",
			},
			{
				title: "Voiles, bravades et soirées",
				text: "Les bravades en mai et les Voiles de Saint-Tropez, fin septembre et début octobre, remplissent la ville hors saison. Pour une soirée à Pampelonne ou un dîner au port, on fixe un point de rendez-vous à l’écart de la foule.",
			},
			{
				title: "Sainte-Maxime, Grimaud, Cogolin, Ramatuelle",
				text: "Votre villa n’est sans doute pas dans Saint-Tropez même. Port Grimaud, Gassin, Ramatuelle et La Croix-Valmer ont chacun leurs accès. Envoyez-moi l’adresse et le code du portail avant l’arrivée.",
			},
		],
		places: [
			"Port de Saint-Tropez",
			"Plage de Pampelonne (Ramatuelle)",
			"Sainte-Maxime",
			"Port Grimaud",
			"Cogolin",
			"Gassin et La Croix-Valmer",
		],
		travel: "Avignon → Saint-Tropez : environ 2 h 40 hors saison, bien plus en été.",
		faq: [
			{
				question: "Quelle est la gare la plus pratique pour Saint-Tropez ?",
				answer:
					"Saint-Raphaël-Valescure ou Les Arcs-Draguignan. Si vous arrivez à Avignon TGV ou à Aix TGV, je peux vous conduire directement jusqu’au golfe.",
			},
			{
				question: "Pouvez-vous rester sur place pour la soirée ?",
				answer:
					"Oui, sur devis. On prévoit l’heure du retour ensemble, avec une marge. C’est à décider à la réservation, vu la distance.",
			},
		],
		nearby: ["vtc-frejus-saint-raphael", "vtc-hyeres", "vtc-draguignan", "vtc-toulon", "transfert-aeroport-marseille"],
	},

	// ---------- Gard (30) ----------
	{
		slug: "vtc-villeneuve-les-avignon",
		name: "Villeneuve-lès-Avignon",
		title: "VTC Villeneuve-lès-Avignon et Les Angles",
		description:
			"Chauffeur VTC à Villeneuve-lès-Avignon, Les Angles et Rochefort-du-Gard : gare TGV, centre d’Avignon, aéroports, soirées. Devis gratuit.",
		h1: "Chauffeur VTC à Villeneuve-lès-Avignon",
		intro:
			"Il suffit de traverser le Rhône : Villeneuve est à dix minutes du centre d’Avignon. Je viens vous prendre pour la gare, un dîner en ville, un avion ou un rendez-vous à l’hôpital.",
		...CAR,
		department: "30",
		updated: UPDATED,
		sections: [
			{
				title: "Rejoindre Avignon quand le pont est bouché",
				text: "Matin et soir, le pont Daladier et celui du Royaume se remplissent en même temps. Pour un train, je prévois 25 minutes jusqu’à Avignon TGV au lieu de 15. Vous arrivez un peu en avance, et c’est bien mieux que l’inverse.",
			},
			{
				title: "La Chartreuse, le fort et le festival",
				text: "Le fort Saint-André, la Chartreuse et la tour Philippe-le-Bel méritent une après-midi. En juillet, le festival d’Avignon déborde jusqu’ici, avec des spectacles qui finissent tard. Dormir à Villeneuve et sortir à Avignon marche très bien, si le retour est prévu.",
			},
			{
				title: "Les Angles, Rochefort et les villages du Gard",
				text: "Aux Angles, à Rochefort-du-Gard, à Pujaut ou à Sauveterre, le dernier bus passe tôt. Je peux vous ramener d’une soirée, emmener un adolescent à la gare ou accompagner un parent à une consultation.",
			},
		],
		places: [
			"Fort Saint-André et Chartreuse",
			"Centre de Villeneuve",
			"Les Angles",
			"Rochefort-du-Gard",
			"Pujaut et Sauveterre",
			"Gare d’Avignon TGV",
		],
		travel: "Centre d’Avignon → Villeneuve : environ 10 minutes, selon la circulation.",
		faq: [
			{
				question: "Êtes-vous autorisé à travailler dans le Gard ?",
				answer:
					"Oui. L’inscription au registre des VTC est valable partout en France. Et Villeneuve n’est qu’à un pont d’Avignon.",
			},
			{
				question: "Puis-je réserver un retour après un spectacle du festival ?",
				answer:
					"Oui. On se retrouve à une porte des remparts, car le centre est fermé aux voitures. Réservez tôt, les soirées de juillet partent vite.",
			},
		],
		nearby: ["vtc-avignon", "vtc-gare-tgv-avignon", "vtc-uzes-pont-du-gard", "vtc-bagnols-sur-ceze", "vtc-le-pontet"],
	},
	{
		slug: "vtc-uzes-pont-du-gard",
		name: "Uzès et Pont du Gard",
		title: "VTC Uzès et Pont du Gard depuis Avignon",
		description:
			"Chauffeur privé vers Uzès et le Pont du Gard depuis Avignon TGV, Nîmes ou l’aéroport. Visite à la journée, mariages, locations. Devis gratuit.",
		h1: "Chauffeur privé vers Uzès et le Pont du Gard",
		intro:
			"Uzès n’a pas de gare, et le Pont du Gard se rejoint mal en car. Depuis Avignon, il faut environ 45 minutes. Je vous attends au train et vous arrivez à temps pour déjeuner place aux Herbes.",
		...CAR,
		department: "30",
		updated: UPDATED,
		sections: [
			{
				title: "Le Pont du Gard et Uzès dans la même journée",
				text: "Le pont est sur la route d’Uzès, on peut donc faire les deux. Commencez par le Pont du Gard le matin, quand il fait moins chaud, puis Uzès pour le déjeuner et le duché. Je garde vos affaires dans la voiture pendant les visites.",
			},
			{
				title: "Jours de marché à Uzès",
				text: "Le samedi, le grand marché occupe la place aux Herbes et déborde dans toute la ville. Le mercredi, il est plus petit et réservé aux producteurs. Le samedi, je vous dépose sur le boulevard : on ne peut pas aller plus près.",
			},
			{
				title: "Mas, mariages et maisons d’hôtes",
				text: "L’Uzège compte beaucoup de mas loués à la semaine et de domaines pour les mariages. Je fais les transferts depuis Avignon TGV ou Nîmes, et les retours de nuit pour les invités. Un plan d’accès m’aide toujours.",
			},
		],
		places: [
			"Place aux Herbes et duché d’Uzès",
			"Pont du Gard (rive gauche et rive droite)",
			"Remoulins",
			"Saint-Quentin-la-Poterie",
			"Collias et gorges du Gardon",
			"Musée du bonbon Haribo",
		],
		travel: "Avignon → Uzès : environ 45 minutes, selon la circulation.",
		faq: [
			{
				question: "Combien de temps faut-il pour visiter le Pont du Gard ?",
				answer:
					"Une heure et demie suffit pour voir le pont et marcher sur les deux rives. Avec le musée ou une baignade, comptez plutôt une demi-journée.",
			},
			{
				question: "Quelle gare choisir pour aller à Uzès ?",
				answer:
					"Avignon TGV ou Nîmes, selon votre train. Les deux sont à moins d’une heure d’Uzès. Envoyez-moi vos horaires et on prend la plus pratique.",
			},
		],
		nearby: ["vtc-nimes", "vtc-villeneuve-les-avignon", "vtc-bagnols-sur-ceze", "vtc-ales", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-bagnols-sur-ceze",
		name: "Bagnols-sur-Cèze",
		title: "VTC Bagnols-sur-Cèze et Marcoule",
		description:
			"Chauffeur VTC à Bagnols-sur-Cèze, Marcoule et Pont-Saint-Esprit : Avignon TGV en 45 minutes, aéroports, trajets professionnels. Devis gratuit.",
		h1: "Chauffeur VTC à Bagnols-sur-Cèze",
		intro:
			"Bagnols est à 40 minutes d’Avignon. Je peux vous conduire au site de Marcoule, à la gare TGV ou à l’aéroport, de jour comme de nuit.",
		...CAR,
		department: "30",
		updated: UPDATED,
		sections: [
			{
				title: "Déplacements vers Marcoule",
				text: "Le site de Marcoule est à une quinzaine de minutes de Bagnols. Je peux prendre vos intervenants à Avignon TGV et les déposer au poste d’accueil. Pour une mission de plusieurs jours, on peut fixer tous les trajets d’avance, avec une seule facture.",
			},
			{
				title: "Le train est revenu, mais pas à toute heure",
				text: "Depuis 2022, des TER s’arrêtent de nouveau à Bagnols et à Pont-Saint-Esprit, vers Avignon et Nîmes. Les départs restent peu nombreux. Pour un TGV tôt le matin ou un retour après 20 h, la voiture reste la solution la plus sûre.",
			},
			{
				title: "Vallée de la Cèze et Pont-Saint-Esprit",
				text: "La Roque-sur-Cèze, les cascades du Sautadet, Goudargues : la vallée est très belle et très visitée l’été. Je vous y conduis depuis Avignon ou depuis votre camping, et je reviens vous chercher en fin de journée.",
			},
		],
		places: [
			"Centre et gare de Bagnols-sur-Cèze",
			"Site de Marcoule",
			"Pont-Saint-Esprit",
			"La Roque-sur-Cèze et cascades du Sautadet",
			"Laudun-l’Ardoise",
			"Goudargues",
		],
		travel: "Avignon → Bagnols-sur-Cèze : environ 40 minutes, selon la circulation.",
		faq: [
			{
				question: "Combien de temps de Bagnols à la gare d’Avignon TGV ?",
				answer:
					"Environ 45 minutes. Le matin, la traversée de Villeneuve et du Rhône ralentit : je prévois au moins un quart d’heure de marge.",
			},
			{
				question: "Allez-vous aussi à Pont-Saint-Esprit ?",
				answer:
					"Oui, c’est à un quart d’heure de Bagnols. Je peux vous y prendre pour Avignon, Orange ou un aéroport.",
			},
		],
		nearby: ["vtc-uzes-pont-du-gard", "vtc-orange", "vtc-bollene", "vtc-villeneuve-les-avignon", "vtc-gare-tgv-avignon"],
	},
	{
		slug: "vtc-ales",
		name: "Alès",
		title: "VTC Alès et Cévennes depuis Avignon",
		description:
			"Chauffeur VTC entre Avignon, Nîmes et Alès : gare, Pôle mécanique, école des Mines, Anduze et portes des Cévennes. Devis gratuit.",
		h1: "Chauffeur VTC à Alès et aux portes des Cévennes",
		intro:
			"Alès est à environ 1 h 20 d’Avignon et ses trains sont peu fréquents. Pour un rendez-vous, une course au Pôle mécanique ou un séjour dans les Cévennes, on fait le trajet d’une traite.",
		...CAR,
		department: "30",
		updated: UPDATED,
		sections: [
			{
				title: "Rejoindre un TGV depuis Alès",
				text: "La plupart des voyageurs passent par Nîmes, à une cinquantaine de minutes. Avignon TGV est plus loin, mais offre parfois un meilleur horaire. Comparez les deux gares avant de réserver, je vous conduis à celle que vous choisissez.",
			},
			{
				title: "Pôle mécanique et école des Mines",
				text: "Le Pôle mécanique d’Alès reçoit des courses et des journées d’essais, un peu à l’écart de la ville. L’école des Mines fait venir étudiants et intervenants. Dans les deux cas, un trajet direct depuis la gare fait gagner du temps.",
			},
			{
				title: "Anduze, la Bambouseraie et le train à vapeur",
				text: "Depuis Anduze, le train à vapeur des Cévennes monte à Saint-Jean-du-Gard en passant par la Bambouseraie. Je peux vous laisser au départ et vous récupérer à l’arrivée, sans que vous ayez à refaire le trajet dans l’autre sens.",
			},
		],
		places: [
			"Gare d’Alès",
			"Pôle mécanique Alès Cévennes",
			"IMT Mines Alès",
			"Anduze",
			"Bambouseraie en Cévennes",
			"Saint-Jean-du-Gard",
		],
		travel: "Avignon → Alès : environ 1 h 20, selon la circulation.",
		faq: [
			{
				question: "Allez-vous dans les villages des Cévennes ?",
				answer:
					"Oui, sur réservation. Les routes sont sinueuses et le téléphone passe mal par endroits : envoyez-moi l’adresse précise et un numéro fixe si vous en avez un.",
			},
			{
				question: "Quel aéroport est le plus proche d’Alès ?",
				answer:
					"Nîmes-Garons, à environ une heure, puis Montpellier. Marseille est nettement plus loin, à presque 2 h.",
			},
		],
		nearby: ["vtc-nimes", "vtc-uzes-pont-du-gard", "vtc-montpellier", "vtc-bagnols-sur-ceze", "vtc-gare-tgv-avignon"],
	},
];

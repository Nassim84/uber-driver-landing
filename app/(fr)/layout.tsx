import type { Metadata, Viewport } from "next";
import { inter, sora } from "../fonts";
import "../globals.css";
import "../intros.css";
import { ActiveIntro } from "@/components/intros";

export const metadata: Metadata = {
	metadataBase: new URL("https://ndrive.fr"),
	title: {
		default: "Chauffeur privé VTC Avignon | Aéroport & gare – N-drive",
		template: "%s | N-drive",
	},
	description:
		"Zakaria, chauffeur VTC à Avignon, vous conduit 24h/24 à l’aéroport de Marseille, aux gares TGV, à Aix, Nîmes ou Montpellier. Devis gratuit, prix fixé à l’avance.",
	applicationName: "N-drive",
	keywords: [
		"VTC Avignon",
		"chauffeur privé Avignon",
		"transfert aéroport Marseille",
		"VTC Aix-en-Provence",
		"chauffeur Provence",
		"N-drive",
		"Ndrive",
	],
	authors: [{ name: "N-drive" }],
	creator: "N-drive",
	publisher: "N-drive",
	robots: {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, "max-image-preview": "large" },
	},
	openGraph: {
		type: "website",
		locale: "fr_FR",
		siteName: "N-drive",
		title: "N-drive | Chauffeur privé VTC en Provence",
		description:
			"Votre chauffeur VTC à Avignon, jour et nuit, pour l’aéroport, la gare ou partout en Provence.",
		images: [
			{
				url: "/images/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Berline de chauffeur privé N-drive",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "N-drive | Chauffeur privé VTC en Provence",
		description: "Votre chauffeur VTC à Avignon, jour et nuit, partout en Provence.",
		images: ["/images/og-image.jpg"],
	},
	icons: {
		icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
		apple: "/apple-icon.png",
	},
};

export const viewport: Viewport = {
	themeColor: "#111417",
	colorScheme: "dark",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="fr"
			className={`${inter.variable} ${sora.variable} bg-background light`}
		>
			<body className="font-sans antialiased">
				<ActiveIntro locale="fr" />
				{children}
			</body>
		</html>
	);
}

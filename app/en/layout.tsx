import type { Metadata, Viewport } from "next";
import { inter, sora } from "../fonts";
import "../globals.css";
import "../intros.css";
import { ActiveIntro } from "@/components/intros";

export const metadata: Metadata = {
	metadataBase: new URL("https://ndrive.fr"),
	title: {
		default: "Private Driver in Avignon | Airport & Train Station Transfers – N-drive",
		template: "%s | N-drive",
	},
	description:
		"Private driver in Avignon, available 24/7: Marseille airport transfers, TGV stations, Aix-en-Provence, Nîmes, Montpellier. Free quote, quick call-back.",
	applicationName: "N-drive",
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
		locale: "en_GB",
		alternateLocale: ["fr_FR"],
		siteName: "N-drive",
		title: "N-drive | Private Driver in Provence",
		description: "Private driver available 24/7 for your trips across Provence.",
		images: [
			{
				url: "/images/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "N-drive private driver sedan",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "N-drive | Private Driver in Provence",
		description: "Private driver available 24/7 across Provence.",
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

export default function EnglishRootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${sora.variable} bg-background light`}
		>
			<body className="font-sans antialiased">
				<ActiveIntro locale="en" />
				{children}
			</body>
		</html>
	);
}

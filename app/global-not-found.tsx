import type { Metadata } from "next";
import { inter, sora } from "./fonts";
import "./globals.css";

// Avec deux layouts racines (fr et en), la 404 a besoin de son propre <html>
export const metadata: Metadata = {
	title: "Page introuvable – N-drive",
	robots: { index: false },
};

export default function GlobalNotFound() {
	return (
		<html
			lang="fr"
			className={`${inter.variable} ${sora.variable} bg-background light`}
		>
			<body className="font-sans antialiased">
				<main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center text-foreground">
					<p className="font-display text-7xl font-bold text-primary">404</p>
					<h1 className="font-display text-2xl font-bold">Page introuvable</h1>
					<p className="max-w-md text-muted-foreground">
						Cette page n’existe pas ou a été déplacée. · This page does not exist.
					</p>
					<div className="flex flex-col gap-3 sm:flex-row">
						<a
							href="/"
							className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
						>
							Retour à l’accueil
						</a>
						<a
							href="/en"
							className="rounded-full border border-border px-6 py-3 text-sm font-semibold"
						>
							English home
						</a>
					</div>
				</main>
			</body>
		</html>
	);
}

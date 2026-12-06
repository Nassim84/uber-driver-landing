import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { QuoteSection } from "@/components/quote-section";
import { Strengths } from "@/components/strengths";
import { NightFilm } from "@/components/night-film/night-film";
import { Destinations } from "@/components/destinations";
import { Reviews } from "@/components/reviews";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";
import { homeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";

export const metadata: Metadata = {
	alternates: {
		canonical: "/en",
		languages: { fr: "/", en: "/en", "x-default": "/" },
	},
};

export default function EnglishHomePage() {
	return (
		<div className="min-h-screen bg-background text-foreground">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(homeJsonLd("en")),
				}}
			/>
			<SiteHeader locale="en" />
			<main>
				<Hero locale="en" />
				<QuoteSection locale="en" />
				<Strengths locale="en" />
				<NightFilm locale="en" />
				<Destinations locale="en" />
				<Reviews locale="en" />
				<Faq locale="en" />
				<Contact locale="en" />
			</main>
			<SiteFooter locale="en" />
		</div>
	);
}

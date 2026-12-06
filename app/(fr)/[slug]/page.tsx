import type { Metadata } from "next";
import { DestinationPage, destinationMetadata } from "@/components/destination-page";
import { DESTINATIONS } from "@/lib/destinations";

type Props = { params: Promise<{ slug: string }> };

// Seules les pages listées dans lib/destinations.ts existent, le reste renvoie une 404
export const dynamicParams = false;

export function generateStaticParams() {
	return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	return destinationMetadata("fr", (await params).slug);
}

export default async function Page({ params }: Props) {
	return <DestinationPage locale="fr" slug={(await params).slug} />;
}

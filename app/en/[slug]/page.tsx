import type { Metadata } from "next";
import { DestinationPage, destinationMetadata } from "@/components/destination-page";
import { DESTINATIONS_EN } from "@/lib/destinations";

type Props = { params: Promise<{ slug: string }> };

// Seules les pages listées dans DESTINATIONS_EN existent, le reste renvoie une 404
export const dynamicParams = false;

export function generateStaticParams() {
	return DESTINATIONS_EN.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	return destinationMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
	return <DestinationPage locale="en" slug={(await params).slug} />;
}

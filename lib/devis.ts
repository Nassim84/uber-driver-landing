export type DevisData = {
	Nom: string;
	Email: string;
	Telephone: string;
	Depart: string;
	Arrivee: string;
	DateHeure: string;
	Message: string;
};

export type DevisError = "invalidEmail" | "invalidPhone" | "sameAddress" | "pastDate";

/** Garde les chiffres et le + : « 06.12.34.56.78 » ou « +33 (0)6 12… » sont des numéros valables */
export function cleanPhone(phone: string): string {
	return phone.replace(/\(0\)/g, "").replace(/[^\d+]/g, "");
}

export function validateDevis(data: DevisData): DevisError | null {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(data.Email)) {
		return "invalidEmail";
	}

	const cleanedPhone = cleanPhone(data.Telephone);
	const phoneRegex = /^(\+?\d{1,3})?\d{9,10}$/;
	if (!phoneRegex.test(cleanedPhone)) {
		return "invalidPhone";
	}

	if (data.Depart.toLowerCase() === data.Arrivee.toLowerCase()) {
		return "sameAddress";
	}

	const now = new Date();
	const dateInput = new Date(data.DateHeure);
	if (dateInput <= now) {
		return "pastDate";
	}

	return null;
}

export async function submitDevis(data: DevisData): Promise<void> {
	const res = await fetch(
		process.env.NEXT_PUBLIC_DEVIS_API_URL ??
			"https://uber-iiia.onrender.com/api/devis",
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		},
	);

	if (!res.ok) {
		throw new Error("Erreur réseau");
	}

	await res.json();
}

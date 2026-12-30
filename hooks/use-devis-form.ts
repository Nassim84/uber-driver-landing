import { useState } from "react";
import { cleanPhone, validateDevis, submitDevis, type DevisData } from "@/lib/devis";
import { getDictionary, type Locale } from "@/lib/i18n";

export function useDevisForm(locale: Locale = "fr") {
	const errors = getDictionary(locale).quote.errors;
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [submitted, setSubmitted] = useState(false);

	async function handleSubmit(form: HTMLFormElement) {
		setError(null);

		const data: DevisData = {
			Nom: (form.elements.namedItem("nom") as HTMLInputElement).value,
			Email: (form.elements.namedItem("email") as HTMLInputElement).value,
			Telephone: cleanPhone(
				(form.elements.namedItem("tel") as HTMLInputElement).value,
			),
			Depart: (form.elements.namedItem("depart") as HTMLInputElement).value,
			Arrivee: (form.elements.namedItem("arrivee") as HTMLInputElement).value,
			DateHeure: new Date(
				(form.elements.namedItem("date") as HTMLInputElement).value,
			).toISOString(),
			Message: (form.elements.namedItem("message") as HTMLTextAreaElement)
				.value,
		};

		const validationError = validateDevis(data);
		if (validationError) {
			setError(errors[validationError]);
			return;
		}

		setLoading(true);
		try {
			await submitDevis(data);
			setSubmitted(true);
		} catch (err) {
			console.error("❌ Erreur envoi devis:", err);
			setError(errors.network);
		} finally {
			setLoading(false);
		}
	}

	function reset() {
		setSubmitted(false);
		setError(null);
	}

	return { loading, error, submitted, handleSubmit, reset };
}

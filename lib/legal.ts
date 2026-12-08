/**
 * Informations légales de l'éditeur (mentions légales, politique de confidentialité).
 * Elles viennent des variables d'environnement (voir .env.example) et sont lues au build.
 * Une variable absente : la ligne correspondante n'est simplement pas affichée.
 */
const env = (value: string | undefined) => value?.trim() || undefined

export const LEGAL = {
	/** Prénom et nom de l'entrepreneur */
	name: env(process.env.LEGAL_NAME),
	/** Nom commercial déclaré au registre */
	tradeName: env(process.env.LEGAL_TRADE_NAME),
	address: env(process.env.LEGAL_ADDRESS),
	siren: env(process.env.LEGAL_SIREN),
	siret: env(process.env.LEGAL_SIRET),
	/** À renseigner seulement si l'activité est assujettie à la TVA */
	vat: env(process.env.LEGAL_VAT),
	/** Numéro d'inscription au registre des exploitants VTC */
	evtc: env(process.env.LEGAL_EVTC),
	/** Autorité qui a délivré l'inscription VTC (nom et adresse, voir le certificat d'inscription) */
	evtcAuthority: env(process.env.LEGAL_EVTC_AUTHORITY),
}

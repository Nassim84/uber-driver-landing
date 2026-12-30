"use client";

/**
 * Sert la bonne taille des photos de /public/images : photo.webp (grand écran),
 * photo-828.webp et photo-640.webp (téléphone). Fichiers préparés à l'avance : pas de
 * conversion à la première visite, et ça marche chez n'importe quel hébergeur.
 *
 * Nouvelle photo → ajouter ses versions -640 et -828 à côté.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
	if (!src.startsWith("/images/") || !src.endsWith(".webp") || width > 828) return src;
	return src.replace(/\.webp$/, width <= 640 ? "-640.webp" : "-828.webp");
}

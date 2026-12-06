import { IntroCyber } from "./intro-cyber"
import type { IntroProps } from "./shared"

/**
 * Le rideau joué à chaque chargement du site.
 * Pour en changer plus tard : créer une variante dans ce dossier et la rendre ici.
 */
export function ActiveIntro(props: IntroProps) {
  return <IntroCyber {...props} />
}

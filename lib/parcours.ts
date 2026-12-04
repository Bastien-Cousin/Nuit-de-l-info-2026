// Ordre du récit, de la première à la dernière page : chapitres 0 à 7, le chapitre train, puis le bilan.
// Le chapitre train a sa propre page (/chapitres/train) et s'intercale après le chapitre TRAIN_APRES.
// C'est la seule source de vérité pour « chapitre suivant » et pour la page qui liste les chapitres.

import { CHAPITRES, type Decor } from "./chapitres";
import { TRAIN, TRAIN_APRES } from "./train";

export type EtapeParcours = {
  // Identifiant : le numéro du chapitre, ou "train"
  cle: string;
  href: string;
  // « Chapitre 3 », « Chapitre train »
  etiquette: string;
  titre: string;
  annee: number;
  lieu?: string;
  decor: Decor | "train";
};

export const PARCOURS: EtapeParcours[] = CHAPITRES.flatMap((c) => {
  const chapitre: EtapeParcours = {
    cle: String(c.numero),
    href: `/chapitres/${c.numero}`,
    etiquette: `Chapitre ${c.numero}`,
    titre: c.titre,
    annee: c.annee,
    lieu: c.lieu,
    decor: c.decor,
  };
  if (c.numero !== TRAIN_APRES) return [chapitre];
  return [
    chapitre,
    {
      cle: "train",
      href: "/chapitres/train",
      etiquette: "Chapitre train",
      titre: TRAIN.titre.fr,
      annee: TRAIN.annee,
      lieu: TRAIN.lieu.fr,
      decor: "train",
    },
  ];
});

// Où mène le bouton de fin d'une étape : l'étape suivante, ou le menu après la dernière
export function suiteDe(cle: string | number) {
  const i = PARCOURS.findIndex((e) => e.cle === String(cle));
  const suivante = i === -1 ? undefined : PARCOURS[i + 1];
  return suivante ? { href: suivante.href, label: suivante.etiquette } : { href: "/", label: "Retour au menu" };
}

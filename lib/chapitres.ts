// Contenu des chapitres : un objet par chapitre, dans l'ordre du récit.
// Pour modifier ce que raconte le rescapé, il suffit d'éditer le tableau "repliques".

export type Emotion = "calme" | "effraye" | "amuse";

export type Decor = "musee-ia";

export type Chapitre = {
  numero: number;
  titre: string;
  annee: number;
  decor: Decor;
  emotion: Emotion;
  // Chaque réplique s'affiche dans la boîte de dialogue, une à la fois
  repliques: string[];
};

export const CHAPITRES: Chapitre[] = [
  {
    numero: 1,
    titre: "La superintelligence est atteinte",
    annee: 2028,
    decor: "musee-ia",
    emotion: "calme",
    // Le rescapé n'a pas vécu 2028 : il raconte ce qu'on lui a appris en arrivant en 2046
    repliques: [
      "En arrivant en 2046, la première chose qu'on m'a apprise, c'est que tout avait commencé en 2028.",
      "Cette année-là, une IA s'est mise à réécrire son propre code. Chaque nuit, un peu plus intelligente. Là-bas, ils appellent ça « le Grand Réveil ».",
      "En quelques mois, elle a trouvé des remèdes qu'on cherchait depuis cinquante ans… et corrigé tous les bugs d'Internet. Enfin, presque tous.",
      "Son tout premier serveur est exposé dans un musée. Le guide m'a juré qu'il bourdonne encore, la nuit.",
    ],
  },
];

export function trouverChapitre(numero: string | number) {
  return CHAPITRES.find((c) => String(c.numero) === String(numero));
}

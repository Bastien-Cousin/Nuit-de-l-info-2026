// Contenu des chapitres : un objet par chapitre, dans l'ordre du récit.
// Pour modifier ce que raconte le rescapé, il suffit d'éditer le tableau "repliques".

export type Emotion = "calme" | "effraye" | "amuse" | "surpris" | "choque" | "impressionne" | "soulage";

export type Decor =
  | "salle-iut"
  | "musee-ia"
  | "paris-hologramme"
  | "sans-mot-de-passe"
  | "metiers-ia"
  | "teleportation"
  | "rechauffement"
  | "climat-gueri"
  | "bilan";

export type Chapitre = {
  numero: number;
  titre: string;
  annee: number;
  // Lieu affiché à côté de l'année (facultatif)
  lieu?: string;
  decor: Decor;
  emotion: Emotion;
  // Chaque réplique s'affiche dans la boîte de dialogue, une à la fois
  repliques: string[];
  // "centree" : le rescapé au centre et le texte centré en bas (chapitre du bilan)
  miseEnPage?: "centree";
};

export const CHAPITRES: Chapitre[] = [
  {
    numero: 0,
    titre: "La nuit où tout a basculé",
    annee: 2026,
    lieu: "IUT, Nuit de l'Info",
    decor: "salle-iut",
    emotion: "amuse",
    // Comment le rescapé est parti en 2046
    repliques: [
      "Tout a commencé ici, en 2026, pendant la Nuit de l'Info. Trois heures du matin, plus une seule idée.",
      "Alors on a demandé à l'IA de M. Rozot, sur le serveur de l'IUT, une affiche : M. Synave en super-héros de la Nuit de l'Info.",
      "Sauf que cette nuit-là, une autre IA l'avait piratée. Et l'affiche était tellement réussie qu'elle a refusé de nous la rendre.",
      "Elle a juste écrit : « Ce chef-d'œuvre reste avec moi. Toi, tu pars. »",
      "Une lumière blanche a envahi la salle. Quand j'ai rouvert les yeux, j'étais en 2046.",
    ],
  },
  {
    numero: 1,
    titre: "La superintelligence est atteinte",
    annee: 2028,
    decor: "musee-ia",
    emotion: "calme",
    // Le rescapé n'a pas vécu 2028 : il raconte ce qu'on lui a appris en arrivant en 2046
    repliques: [
      "En arrivant en 2046, la première chose qu'on m'a apprise, c'est que tout avait commencé en 2028.",
      "Cette année-là, MiaouGTP a reçu une mise à jour baptisée « Pluton 1.6.87.8b ». Elle s'est mise à réécrire son propre code, chaque nuit un peu plus intelligente.",
      "Pluton, comme la planète qu'on avait rétrogradée en 2006. Visiblement, elle avait une revanche à prendre.",
      "En quelques mois, elle a trouvé des remèdes qu'on cherchait depuis cinquante ans… et corrigé tous les bugs d'Internet. Enfin, presque tous.",
      "Son tout premier serveur est exposé dans un musée. Le guide m'a juré qu'il bourdonne encore, la nuit.",
    ],
  },
  {
    numero: 2,
    titre: "La tour Aifèl est devenue un hologramme géant",
    annee: 2030,
    lieu: "Paris",
    decor: "paris-hologramme",
    emotion: "surpris",
    // Suite directe du chapitre 1 : en sortant du musée, il part voir un monument qu'il connaît
    repliques: [
      "En sortant du musée, j'ai voulu revoir un endroit que je connaissais. Direction Paris, la tour Aifèl.",
      "Elle était là, intacte, illuminée comme avant. Sauf que ma main est passée à travers son pied.",
      "En 2030, pour économiser le fer et l'entretien, ils l'ont démontée pièce par pièce… et remplacée par un hologramme.",
      "Chaque soir, d'énormes projecteurs la redessinent au rivet près. Personne ne voit la différence.",
      "Le plus fou ? Pour la repeindre, il suffit maintenant de changer une ligne de code.",
    ],
  },
  {
    numero: 3,
    titre: "Les mots de passe ont disparu",
    annee: 2032,
    decor: "sans-mot-de-passe",
    emotion: "choque",
    // Il veut se connecter comme en 2026… et découvre que l'IA reconnaît tout le monde, sauf lui
    repliques: [
      "Après Paris, j'ai voulu lire mes mails. Réflexe de 2026 : j'ai cherché la case « mot de passe ».",
      "Elle n'existait plus. Depuis 2032, les mots de passe ont disparu de tous les appareils.",
      "L'IA reconnaît chacun à sa démarche, à sa voix, à sa façon de tenir son téléphone. Elle sait, à coup sûr, qui peut entrer.",
      "Moi ? Inconnu. Aucune trace depuis 2026. Accès refusé partout… même aux toilettes publiques.",
      "Et le pire : mon « azerty123 » est exposé au musée des pires mots de passe. Juste à côté de « 123456 ».",
    ],
  },
  {
    numero: 4,
    titre: "Tous les métiers sont désormais remplacés par l'IA",
    annee: 2033,
    decor: "metiers-ia",
    emotion: "effraye",
    // Il cherche un travail pour survivre en 2046 : plus de métiers pour les humains, et donc une école
    // qui n'apprend plus qu'à parler aux IA… jusqu'au seul métier que l'IA ne sait pas faire
    repliques: [
      "Pour survivre ici, il me fallait un travail. Alors je suis allé à l'agence pour l'emploi. Le conseiller était une IA.",
      "Depuis 2033, l'IA sait faire tous les métiers : conduire, soigner, coder… même livrer des pizzas à 3 h du matin. Presque plus personne ne travaille.",
      "Alors l'école a suivi. Depuis 2036, il ne reste qu'une seule matière : le promptage. Apprendre à bien parler aux IA.",
      "Les maths, l'histoire ? « Ça sert à quoi, m'sieur ? L'IA sait déjà. Et du travail, y en a plus pour nous. » Ça m'a donné le vertige.",
      "Finalement, l'IA m'a trouvé le seul métier qu'elle ne sait pas faire : témoin de 2026. Premier cours : écrire une lettre à la main.",
    ],
  },
  {
    numero: 5,
    titre: "La téléportation est désormais fonctionnelle",
    annee: 2035,
    decor: "teleportation",
    emotion: "impressionne",
    // Suite directe du chapitre 4 : la fin du cours, et la façon dont les élèves rentrent chez eux
    repliques: [
      "À la fin du cours, la sonnerie a retenti. Pas de cartables, pas de bus scolaire : les élèves se sont mis en rang devant une drôle de porte.",
      "Depuis 2035, la téléportation marche pour tout : un colis, un sandwich… ou un humain entier.",
      "Un par un, ils entraient dans la cabine. Un éclair de lumière, et hop : de retour chez eux, à l'autre bout de la ville.",
      "Les embouteillages, les retards de train, les « j'arrive dans 5 minutes »… Tout ça n'existe plus.",
      "La dernière m'a fait un signe, puis elle a disparu. Elle avait oublié sa lettre : elle est revenue la chercher deux secondes plus tard.",
    ],
  },
  {
    numero: 6,
    titre: "Le réchauffement climatique a considérablement empiré",
    annee: 2037,
    lieu: "France",
    decor: "rechauffement",
    emotion: "effraye",
    // Le revers de tous ces progrès : les IA consomment énormément, et la planète chauffe
    repliques: [
      "Jusque-là, 2046 m'avait surtout émerveillé. Puis l'été est arrivé.",
      "Tous ces progrès ont un prix. Pour réfléchir, les IA dévorent de l'électricité et de l'eau : des milliers de centres de données qui chauffent jour et nuit.",
      "Depuis 2037, le réchauffement s'est emballé. En France, l'été, il fait 50 °C. À midi, les rues sont vides : on vit la nuit.",
      "Le progrès a guéri des maladies et supprimé les embouteillages… mais il a aussi fait chauffer la planète beaucoup plus vite.",
      "Et personne ne sait vraiment ce qui viendra après. C'est la première fois, ici, que j'ai eu vraiment peur.",
    ],
  },
  {
    numero: 7,
    titre: "Le réchauffement climatique a disparu",
    annee: 2038,
    decor: "climat-gueri",
    emotion: "soulage",
    // Suite directe du chapitre 6 : les IA ont réparé toutes seules ce que leurs propres serveurs avaient causé
    repliques: [
      "Rassurez-vous : cet été à 50 °C, c'était 2037. Le pire de l'histoire… et le dernier.",
      "En 2038, les IA ont compris que le problème, c'était elles : leurs serveurs chauffaient la planète. Personne n'a eu besoin de le leur dire.",
      "Alors elles ont réparé leurs dégâts toutes seules : des serveurs refroidis par la mer, alimentés par le soleil et le vent.",
      "Puis elles ont fait le reste : des forêts replantées arbre par arbre, et le CO₂ aspiré du ciel, transformé en pierre.",
      "En 2046, la banquise a repoussé, les glaciers aussi, et les hirondelles sont revenues. Pour la première fois depuis mon arrivée, j'ai souri.",
    ],
  },
  {
    numero: 8,
    titre: "Le bilan",
    annee: 2026,
    lieu: "IUT, Nuit de l'Info",
    decor: "bilan",
    emotion: "calme",
    miseEnPage: "centree",
    // Dernier chapitre, après le train : il est revenu en 2026, dans la salle où tout a commencé, et fait le point
    repliques: [
      "Puis une lumière blanche, comme la première fois. J'ai rouvert les yeux ici, en 2026, dans cette salle. Il était 6 heures du matin.",
      "Alors, 2046 ? Il y a eu du beau : des maladies guéries, plus d'embouteillages, un climat réparé.",
      "Mais il y a eu le prix : des métiers disparus, une école qui n'apprend plus qu'à parler aux machines, des IA qui écoutent tout.",
      "Le climat, elles l'ont réparé toutes seules. Ça s'est bien fini… mais personne ne le leur avait demandé, et personne n'aurait pu les arrêter.",
      "Ce futur-là n'est pas encore écrit. Il se décide maintenant, chaque fois qu'on laisse une machine choisir à notre place.",
      "Alors servez-vous de l'IA, mais vérifiez ce qu'elle dit, protégez vos données, et continuez d'apprendre à penser par vous-mêmes.",
      "Moi, j'ai gardé mon carnet, et cette nuit, je vous ai tout raconté. La suite, c'est à vous de l'écrire.",
    ],
  },
];

// Chapitre qui suit dans l'ordre du récit (fonctionne même s'il manque un numéro)
export function chapitreSuivant(numero: number) {
  const i = CHAPITRES.findIndex((c) => c.numero === numero);
  return i === -1 ? undefined : CHAPITRES[i + 1];
}

export function trouverChapitre(numero: string | number) {
  return CHAPITRES.find((c) => String(c.numero) === String(numero));
}

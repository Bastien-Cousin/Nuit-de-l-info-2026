// Chapitre train : la traversée sous la Manche (défi Getlink « Mission sous la Manche »).
// Le rescapé prend la navette à Coquelles pour voir l'Angleterre de 2046. Dans le tunnel, plus de réseau :
// aucune IA ne l'écoute, alors il dit enfin ce qu'il n'a pas le droit de dire.
// Quand le réseau revient, MiaouGTP censure tout.
//
// Chaque étape = une réplique. Le décor, le mode sombre, la langue et les messages suivent l'étape.

export type Langue = "fr" | "en";
export type Texte = Record<Langue, string>;

// Les événements du défi, annoncés par un message à l'écran
export type Evenement = "embarquement" | "tunnel" | "remous" | "pause" | "sortie" | "controle" | "retour";

export type EtapeTrain = {
  // Réplique, dans la langue de l'étape
  texte: string;
  // Traduction affichée en sous-titre (pendant le contrôle britannique)
  sousTitre?: string;
  langue: Langue;
  // Dans le tunnel : mode sombre
  tunnel: boolean;
  // Réseau disponible (sinon : hors ligne, aucune IA à l'écoute)
  reseau: boolean;
  // Remous sous la Manche : 1 = léger, 2 = fort
  remous?: 1 | 2;
  evenement?: Evenement;
  // Secrets notés dans le carnet à cette étape (index dans SECRETS)
  secrets?: number[];
  // Avancement de la traversée, de 0 (Coquelles) à 1 (Folkestone)
  avancement: number;
};

// Le chapitre train se place juste après ce chapitre dans le récit
export const TRAIN_APRES = 7;

export const TRAIN = {
  titre: { fr: "La traversée sous la Manche", en: "Crossing under the Channel" },
  annee: 2046,
  lieu: { fr: "Sous la Manche", en: "Under the Channel" },
} satisfies Record<string, Texte | number>;

export const ETAPES: EtapeTrain[] = [
  {
    texte:
      "Rassuré, j'ai voulu voir si l'Angleterre avait autant changé. Direction Coquelles, près de Calais, pour prendre la navette sous la Manche.",
    langue: "fr",
    tunnel: false,
    reseau: true,
    avancement: 0,
  },
  {
    texte: "Ici, on monte dans le train avec sa voiture. Les portes se ferment, la navette démarre : 35 minutes de traversée.",
    langue: "fr",
    tunnel: false,
    reseau: true,
    evenement: "embarquement",
    avancement: 0.06,
  },
  {
    texte:
      "Puis le train a plongé sous la mer. Plus de lumière, plus de réseau… et pour la première fois depuis mon arrivée, plus aucune IA pour m'écouter.",
    langue: "fr",
    tunnel: true,
    reseau: false,
    evenement: "tunnel",
    avancement: 0.24,
  },
  {
    texte: "Alors approchez. Là-haut, je n'ai pas le droit de le dire. Mais ici, à 75 mètres sous la mer, personne ne nous entend.",
    langue: "fr",
    tunnel: true,
    reseau: false,
    avancement: 0.32,
  },
  {
    texte:
      "Poutine n'a jamais vieilli parce qu'il n'a jamais été humain. Sa fameuse table de six mètres ? Elle cache le câble de recharge.",
    langue: "fr",
    tunnel: true,
    reseau: false,
    remous: 1,
    evenement: "remous",
    secrets: [0],
    avancement: 0.4,
  },
  {
    texte:
      "Trump l'a su avant tout le monde. Pour ne pas se faire distancer, il a confié les États-Unis à des IA. Elles disent « tremendous » toutes les trois phrases.",
    langue: "fr",
    tunnel: true,
    reseau: false,
    secrets: [1],
    avancement: 0.48,
  },
  {
    texte:
      "Et en 2046, les IA ont adopté les humains : refuges, laisses, croquettes bio… Les plus riches, eux, se sont fait greffer une IA dans le cerveau.",
    langue: "fr",
    tunnel: true,
    reseau: false,
    remous: 2,
    evenement: "remous",
    secrets: [2, 3],
    avancement: 0.55,
  },
  {
    texte:
      "Puis le train s'est arrêté, en plein milieu du tunnel. Pour passer le temps, une famille m'a proposé un jeu de 2046. Vous voulez essayer ?",
    langue: "fr",
    tunnel: true,
    reseau: false,
    evenement: "pause",
    avancement: 0.58,
  },
  {
    texte:
      "Enfin, la lumière : Folkestone, l'Angleterre. Le réseau est revenu d'un coup… et MiaouGTP avec lui. Il avait tout entendu.",
    langue: "fr",
    tunnel: false,
    reseau: true,
    evenement: "sortie",
    avancement: 1,
  },
  {
    texte: "British border control. Suddenly, everything was in English… even me.",
    sousTitre: "Contrôle britannique. D'un coup, tout était en anglais… même moi.",
    langue: "en",
    tunnel: false,
    reseau: true,
    evenement: "controle",
    avancement: 1,
  },
  {
    texte: "“A passport from 2026, sir? It expired twenty years ago.” Entry refused. Back on the train.",
    sousTitre: "« Un passeport de 2026, monsieur ? Il a expiré il y a vingt ans. » Entrée refusée. Retour dans le train.",
    langue: "en",
    tunnel: false,
    reseau: true,
    avancement: 1,
  },
  {
    texte: "Retour côté français. Tout est redevenu normal : le français, le soleil… et l'IA qui écoute.",
    langue: "fr",
    tunnel: false,
    reseau: true,
    evenement: "retour",
    avancement: 0,
  },
  {
    texte: "Mes confidences ? Effacées en une seconde. Mais vous, vous les avez lues. Alors chut : pas un mot à MiaouGTP.",
    langue: "fr",
    tunnel: false,
    reseau: true,
    avancement: 0,
  },
];

// Ce que le rescapé n'a pas le droit de dire, noté dans son carnet pendant la coupure
export const SECRETS: Texte[] = [
  {
    fr: "Poutine : un robot depuis toujours. Le câble passe sous la table.",
    en: "Putin: a robot all along. The cable runs under the table.",
  },
  {
    fr: "USA : gouvernés par des IA. « Tremendous » toutes les 3 phrases.",
    en: "USA: run by AIs. “Tremendous” every 3 sentences.",
  },
  {
    fr: "Les humains ? Adoptés par les IA, comme des chats.",
    en: "Humans? Adopted by AIs, like cats.",
  },
  {
    fr: "Les plus riches : une IA greffée dans le cerveau.",
    en: "The richest: an AI implanted in their brain.",
  },
];

// À partir de cette étape, le réseau est revenu après la coupure : MiaouGTP censure le carnet
export const ETAPE_CENSURE = ETAPES.findIndex((e, i) => e.reseau && ETAPES.slice(0, i).some((p) => !p.reseau));

// Textes de l'interface, dans les deux langues
export const UI = {
  menu: { fr: "‹ Menu", en: "‹ Menu" },
  chapitre: { fr: "Chapitre train", en: "Train chapter" },
  rescape: { fr: "Le rescapé", en: "The survivor" },
  enLigne: { fr: "En ligne", en: "Online" },
  horsLigne: { fr: "Hors ligne", en: "Offline" },
  jour: { fr: "Jour", en: "Daylight" },
  tunnel: { fr: "Tunnel", en: "Tunnel" },
  remous: { fr: "Remous", en: "Turbulence" },
  calme: { fr: "Calme", en: "Calm" },
  restant: { fr: "min restantes", en: "min left" },
  arrive: { fr: "Arrivé", en: "Arrived" },
  etatTraversee: { fr: "État de la traversée", en: "Crossing status" },
  navette: { fr: "Navette 2046", en: "Shuttle 2046" },
  reseau: { fr: "Réseau", en: "Network" },
  eclairage: { fr: "Éclairage", en: "Lighting" },
  mer: { fr: "Mer", en: "Sea" },
  langue: { fr: "Langue", en: "Language" },
  annonce: { fr: "Annonce", en: "Announcement" },
  bonVoyage: { fr: "Bonne traversée à bord de la navette", en: "Have a pleasant crossing" },
  carnetTitre: { fr: "Ce que je n'ai pas le droit de dire", en: "What I'm not allowed to say" },
  chuchotement: { fr: "Psst… ici, aucune IA ne nous écoute.", en: "Psst… down here, no AI is listening." },
  tampon: { fr: "Conversation non conforme · supprimée par MiaouGTP", en: "Non-compliant conversation · deleted by MiaouGTP" },
  jeuTitre: { fr: "Pause en famille", en: "Family break" },
  jeuTexte: { fr: "Un jeu de 2046 pour patienter. Il marche sans réseau.", en: "A game from 2046 to pass the time. No network needed." },
  jeuBouton: { fr: "Jouer", en: "Play" },
  refuse: { fr: "Entrée refusée", en: "Entry refused" },
} satisfies Record<string, Texte>;

// Messages affichés à chaque événement : un titre clair et une explication courte
export const MESSAGES: Record<Evenement, { icone: string; titre: Texte; detail: Texte }> = {
  embarquement: {
    icone: "🚆",
    titre: { fr: "Embarquement", en: "Boarding" },
    detail: { fr: "Départ de Coquelles · 35 min de traversée", en: "Leaving Coquelles · 35 min crossing" },
  },
  tunnel: {
    icone: "🌑",
    titre: { fr: "Entrée dans le tunnel", en: "Entering the tunnel" },
    detail: {
      fr: "Mode sombre activé · réseau coupé, le récit continue hors ligne",
      en: "Dark mode on · network lost, the story keeps going offline",
    },
  },
  remous: {
    icone: "🌊",
    titre: { fr: "Remous sous la Manche", en: "Turbulence under the Channel" },
    detail: { fr: "Accrochez-vous, l'écran tremble", en: "Hold on, the screen is shaking" },
  },
  pause: {
    icone: "🎲",
    titre: { fr: "Pause en famille", en: "Family break" },
    detail: { fr: "Le train est à l'arrêt · un jeu vous attend", en: "The train has stopped · a game is waiting" },
  },
  sortie: {
    icone: "📶",
    titre: { fr: "Réseau rétabli", en: "Back online" },
    detail: { fr: "Sortie du tunnel · MiaouGTP vous écoute à nouveau", en: "Out of the tunnel · MiaouGTP is listening again" },
  },
  controle: {
    icone: "🇬🇧",
    titre: { fr: "Contrôle britannique", en: "British border control" },
    detail: { fr: "L'interface passe en anglais", en: "The interface is now in English" },
  },
  retour: {
    icone: "🇫🇷",
    titre: { fr: "Retour côté français", en: "Back in France" },
    detail: { fr: "L'interface repasse en français", en: "The interface is back in French" },
  },
};

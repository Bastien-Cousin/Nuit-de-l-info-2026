# Rescapé de 2046 - Nuit de l'Info 2026

> **Ce que l'IA fera de nous, je l'ai vu…**


Site narratif réalisé pendant la **Nuit de l'Info 2026** (3–4 décembre 2026), à l'IUT du Littoral Côte d'Opale, à Calais.

Une nuit de 2026, en pleine Nuit de l'Info, un étudiant est envoyé par erreur en **2046** par une IA un peu trop fière de son œuvre. Il n'y reste que peu de temps, mais assez pour découvrir ce que l'intelligence artificielle a fait du monde. Revenu à 6 heures du matin dans la même salle, il raconte ce qu'on lui a appris là-bas : le beau, le prix à payer, et ce qu'il nous reste à décider.

Le visiteur ne lit pas une page d'information : il écoute un **rescapé** lui raconter vingt ans d'avenir, réplique après réplique, dans des décors qui changent avec chaque phrase.

---

## Sommaire

- [L'expérience](#lexpérience)
- [Les chapitres](#les-chapitres)
- [Les pages du site](#les-pages-du-site)
- [Défis relevés](#défis-relevés)
- [Ergonomie et accessibilité](#ergonomie-et-accessibilité)
- [Technique](#technique)
- [Lancer le projet](#lancer-le-projet)
- [Organisation du code](#organisation-du-code)
- [Modifier l'histoire](#modifier-lhistoire)
- [Limites connues](#limites-connues)
- [Équipe et crédits](#équipe-et-crédits)

> https://rescape-de-2046.netlify.app
---

## L'expérience

- **Un récit, pas un musée.** Chaque chapitre est une suite de répliques courtes, écrites à la machine dans une boîte de dialogue façon jeu vidéo.
- **Des décors qui réagissent.** Le fond de chaque chapitre est une scène en plusieurs couches. À chaque réplique, quelque chose change : un projecteur s'allume, un portail s'ouvre, le soleil se couche, une photo apparaît.
- **De la profondeur.** Les couches du décor bougent légèrement avec la souris (effet de parallaxe), sauf si le visiteur préfère moins d'animations.
- **Un ton léger sur un sujet sérieux.** L'IA guérit des maladies, supprime les embouteillages et répare le climat… mais elle a aussi supprimé les métiers, réduit l'école au « promptage » et écoute tout le monde. Le dernier chapitre fait le bilan et rend la main au visiteur : _« La suite, c'est à vous de l'écrire. »_

---

## Les chapitres

Le récit se lit dans l'ordre : chapitres 0 à 7, puis la traversée en train, puis le bilan.

| Étape      | Année | Titre                                                 | Décor                                                         |
| ---------- | ----- | ----------------------------------------------------- | ------------------------------------------------------------- |
| Chapitre 0 | 2026  | La nuit où tout a basculé                             | Une salle de l'IUT, à 3 h du matin, pendant la Nuit de l'Info |
| Chapitre 1 | 2028  | La superintelligence est atteinte                     | Le musée de 2046 et le tout premier serveur de MiaouGTP       |
| Chapitre 2 | 2030  | La tour Aifèl est devenue un hologramme géant         | Paris, la nuit, et les projecteurs qui redessinent la tour    |
| Chapitre 3 | 2032  | Les mots de passe ont disparu                         | Un monde où l'IA reconnaît tout le monde… sauf lui            |
| Chapitre 4 | 2033  | Tous les métiers sont désormais remplacés par l'IA    | L'agence pour l'emploi, puis l'école du promptage             |
| Chapitre 5 | 2035  | La téléportation est désormais fonctionnelle          | La sortie de l'école et le portail de téléportation           |
| Chapitre 6 | 2037  | Le réchauffement climatique a considérablement empiré | Une France à 50 °C, vidée par la sécheresse                   |
| Chapitre 7 | 2038  | Le réchauffement climatique a disparu                 | Les forêts replantées et la banquise qui repousse             |
| Train      | 2046  | La traversée sous la Manche                           | La navette, le tunnel, le contrôle britannique                |
| Chapitre 8 | 2026  | Le bilan                                              | Retour dans la salle de l'IUT, à 6 h du matin                 |

---

## Les pages du site

| Adresse               | Contenu                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------- |
| `/`                   | Accueil façon menu de jeu : _Lancer l'expérience_, _Choisir le chapitre_, _Options_     |
| `/chapitres`          | Une fenêtre par chapitre, avec le ciel de son époque : on reprend le récit où l'on veut |
| `/chapitres/0` … `/8` | Les chapitres du récit                                                                  |
| `/chapitres/train`    | La traversée sous la Manche (défi Getlink)                                              |
| `/options`            | Vitesse du texte, animations réduites, taille du texte, avec un aperçu en direct        |
| `/credits`            | L'équipe, les défis, les images et les remerciements                                    |
| `/mentions-legales`   | Éditeur, hébergement, Nuit de l'Info 2026, données personnelles                         |

---

## Défis relevés

### Nuit de l'Info 2026 : le sujet national

Tout le site : un récit interactif qui interroge ce que l'IA va changer dans nos vies, sans la diaboliser ni l'encenser, et qui se termine sur des conseils concrets : vérifier ce que dit l'IA, protéger ses données, continuer d'apprendre à penser par soi-même.

### Getlink Eurotunnel : « Mission sous la Manche »

Le chapitre train (`/chapitres/train`) est entièrement construit autour du défi. Rassuré par le climat réparé, le rescapé prend la navette à Coquelles pour voir l'Angleterre de 2046. Dans le tunnel, plus de réseau : aucune IA ne l'écoute, alors il confie enfin ce qu'il n'a pas le droit de dire. Quand le réseau revient, MiaouGTP censure tout.

La coupure de réseau n'est donc pas un accident à subir : elle **fait partie de l'histoire**.

**Les événements de la traversée**

| Événement                 | Réaction de l'interface                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 🚆 Embarquement           | Annonce en gare, départ de Coquelles, compteur des 35 minutes de traversée                                      |
| 🌑 Passage dans le tunnel | Le site passe en **mode sombre**, l'indicateur passe à **« Hors ligne »**, le rescapé se met à chuchoter        |
| 🌊 Remous sous la Manche  | **L'écran tremble** : le wagon, les vagues et le ferry en surface tanguent, plus ou moins fort selon les remous |
| 🎲 Pause en famille       | Le train s'arrête et propose **le vestiaire de Pingu**, un jeu de paires bilingue qui marche hors connexion     |
| 🇬🇧 Contrôle britannique   | **L'interface passe en anglais**, avec les sous-titres en français                                              |
| 🇫🇷 Retour côté français   | **L'interface repasse en français**, le réseau revient… et le carnet de confidences est tamponné « supprimé »   |

**Choix d'ergonomie**

- Chaque changement d'état est annoncé par un **message clair** sur un panneau de gare, avec un titre et une explication courte (« Mode sombre activé · réseau coupé, le récit continue hors ligne »).
- Un tableau **« État de la traversée »** reste visible : réseau, éclairage, mer, langue et minutes restantes. On comprend en un coup d'œil ce qui a changé.
- Les annonces sont **bilingues** : la traduction s'affiche sous chaque message.
- Le **carnet** du rescapé note les confidences au fil de la traversée : le visiteur garde une trace de ce qu'il a appris.
- Des photos apparaissent au moment où l'on parle des personnes concernées, pour que les plus jeunes suivent.

**Gestion du mode dégradé**

- Une fois la page ouverte, toute la traversée se déroule **dans le navigateur** : les répliques, les décors (dessinés en CSS) et les événements ne demandent aucune requête au serveur. Le récit continue même si la connexion tombe.
- Le visiteur n'attend jamais le réseau pour avancer : rien ne charge entre deux répliques.
- Les décors n'utilisent presque pas d'images : s'il en manque une, la scène reste lisible.

**Accessibilité de la traversée**

- Les langues sont marquées (`lang="fr"` / `lang="en"`) pour que les lecteurs d'écran changent de prononciation au contrôle britannique.
- Les annonces du panneau de gare sont lues par les lecteurs d'écran (`aria-live`).
- Avec les animations réduites, l'écran **ne tremble plus** : la scène change sans secousse.

### Red Bull : « Prends tes ailes »

Le défi : que le site utilise **au maximum 300 Mo de mémoire** chez le visiteur. Nos choix pour rester léger :

- **Décors en CSS** : bâtiments, ciels, trains, serveurs, arbres et portails sont dessinés avec du HTML et du CSS, sans images lourdes, sans canvas, sans 3D.
- **Peu d'images, toutes en WebP** : l'ensemble des images du site pèse environ **520 Ko**. Elles passent par `next/image`, qui les redimensionne à la taille d'affichage.
- **Aucune bibliothèque d'animation** : tout est fait en CSS (`@keyframes`, transitions), et le parallaxe modifie seulement deux variables CSS.
- **Pas de rendu React à chaque image** : le parallaxe et les effets n'utilisent pas l'état React, rien ne se redessine en boucle.
- **Pages pré-rendues** par Next.js et chargées à la demande : on ne télécharge que le chapitre qu'on lit.

**Mesure** : version de production, Chromium dans une fenêtre de 1366 × 768, chaque page ouverte dans un navigateur neuf puis lue jusqu'à la dernière réplique. Le chiffre retenu est la mémoire privée du processus de l'onglet au moment le plus haut, comme dans le gestionnaire de tâches de Chrome. Un onglet vide (`about:blank`) occupe déjà environ 65 Mo.

| Page                                | Mémoire de l'onglet | Tas JavaScript |
| ----------------------------------- | ------------------- | -------------- |
| Accueil, crédits, options, mentions | 62 à 66 Mo          | 3 Mo           |
| Choisir le chapitre                 | 62 Mo               | 3 Mo           |
| Chapitres 0 à 8                     | 85 à 107 Mo         | 3 Mo           |
| Chapitre train (le plus lourd)      | 130 à 155 Mo        | 3,4 Mo         |

Selon les essais, toutes les pages restent **sous 160 Mo**, loin de la limite de 300 Mo.

### KPS × ESIEA : « Le pingouin prend la page »

**Le vestiaire de Pingu** est un jeu de paires avec Pingu, la mascotte de KPS. Avant de partir sur la banquise, Pingu a perdu ses affaires : sardine, écharpe, longue-vue, bouée, gants, botte, sac à dos et lunettes de ski. Le joueur ouvre les casiers deux par deux pour retrouver les 8 paires.

**Où le trouver** : dans le chapitre train, quand la navette s'arrête au milieu du tunnel. L'écran « Pause en famille » propose de jouer, et le jeu s'ouvre par-dessus le récit. Il sert donc aussi d'activité hors connexion pour le défi Getlink.

**Les éléments HTML détournés en jeu**

| Élément HTML    | Son rôle dans le jeu                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| `<dialog>`      | Le vestiaire : une vraie fenêtre modale, ouverte avec `showModal()` et refermée par un formulaire `method="dialog"` |
| `<details>`     | Chaque casier : la porte s'ouvre et se referme grâce au comportement natif de l'élément                             |
| `<summary>`     | La porte du casier, avec son numéro : c'est elle qu'on clique                                                       |
| `<output>`      | Le tableau des scores : paires trouvées et messages du jeu                                                          |
| `<ul>` / `<li>` | La rangée de casiers                                                                                                |
| `::backdrop`    | La pénombre du tunnel derrière la fenêtre de jeu                                                                    |

**Comment ça marche**

- Le jeu n'utilise pas de canvas : ses règles tiennent dans un petit fichier en **JavaScript pur** (`jeu-pingu.js`), qui écoute les événements natifs `toggle` des casiers.
- On ne peut pas ouvrir de troisième casier tant que deux sont ouverts.
- Si les deux objets sont différents, les casiers se referment tout seuls au bout d'une seconde. Si c'est une paire, ils restent ouverts et sont verrouillés.
- Le bouton _Rejouer_ remélange les objets dans les casiers.
- **Le jeu suit la traversée** : il est en français ou en anglais selon la langue du moment, noms des objets compris.
- **Sans réseau** : le jeu ne fait aucune requête. Même le logo KPS s'efface proprement s'il ne peut pas être chargé.

**Accessibilité**

- Le jeu se joue entièrement **au clavier** : Tab pour passer d'un casier à l'autre, Entrée ou Espace pour l'ouvrir, Échap pour revenir au récit.
- Les lecteurs d'écran annoncent chaque casier par son numéro, puis l'objet trouvé, les paires et la victoire, grâce à `<output>`.
- Les touches du jeu ne font pas avancer le récit en arrière-plan.

---

## Ergonomie et accessibilité

**Navigation**

- Le récit se lit **au clavier** : flèche droite, Entrée ou Espace pour avancer, flèche gauche pour revenir.
- On peut aussi **cliquer** sur le texte ou utiliser les boutons _Précédent_ et _Suivant_.
- Un premier clic affiche la réplique entière ; le suivant passe à la réplique d'après. Personne n'est obligé d'attendre la fin de l'écriture.
- La page `/chapitres` permet de reprendre le récit à n'importe quel chapitre.
- Chaque chapitre propose, à la fin, un lien vers le suivant.

**Lecteurs d'écran**

- La réplique complète est annoncée d'un seul coup (`aria-live`), pas lettre par lettre.
- Les décors sont purement visuels et masqués aux lecteurs d'écran (`aria-hidden`).
- Le site est déclaré en français (`lang="fr"`) et chaque passage en anglais est marqué.

**Options du visiteur (`/options`)**

- **Vitesse du texte** : lente, normale, rapide ou instantanée.
- **Animations réduites** : plus de parallaxe, plus de secousses, plus de clignotements.
- **Taille du texte** : normale ou grande ; les répliques grossissent davantage que le reste.
- Un **aperçu** permet d'essayer les réglages dans la vraie boîte de dialogue.
- Les réglages sont gardés dans le navigateur (`localStorage`) et appliqués avant le premier affichage, pour éviter tout saut à l'ouverture d'une page.

**Mouvement**

- Le réglage système **« réduire les animations »** (`prefers-reduced-motion`) est respecté partout, même sans passer par les options.

**Mobile**

- Les décors, la boîte de dialogue et les photos ont une mise en page dédiée aux petits écrans.

---

## Technique

| Outil                       | Usage                                                           |
| --------------------------- | --------------------------------------------------------------- |
| **Next.js 16** (App Router) | Pages, routes des chapitres, pré-rendu, optimisation des images |
| **React 19**                | Boîte de dialogue, scènes, options                              |
| **TypeScript**              | Tout le code                                                    |
| **Tailwind CSS 4**          | Mise en page des pages et des composants                        |
| **CSS classique**           | Décors des chapitres, un fichier par scène                      |
| **ESLint** et **Prettier**  | Qualité et mise en forme du code                                |

---

## Lancer le projet

Prérequis : **Node.js 20 ou plus récent** et npm.

```bash
git clone https://github.com/Bastien-Cousin/Nuit-de-l-info-2026.git
cd Nuit-de-l-info-2026
npm install
```

| Commande               | Rôle                                               |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Serveur de développement sur http://localhost:3000 |
| `npm run build`        | Version de production                              |
| `npm run start`        | Lance la version de production                     |
| `npm run lint`         | Vérifie le code avec ESLint                        |
| `npm run format`       | Met en forme le code avec Prettier                 |
| `npm run format:check` | Vérifie la mise en forme sans rien modifier        |

---

## Organisation du code

```
app/
  page.tsx                  Accueil (menu principal)
  chapitres/
    page.tsx                Choisir le chapitre (une fenêtre par chapitre)
    [numero]/page.tsx       Un chapitre du récit
    train/page.tsx          La traversée sous la Manche
  options/                  Réglages du visiteur
  credits/                  Crédits
  mentions-legales/         Mentions légales

components/
  features/
    accueil/                Le rescapé et les lueurs de l'accueil
    chapitre/
      Dialogue.tsx          La boîte de dialogue (écriture, clavier, options)
      SceneChapitre.tsx     Relie la réplique en cours au décor
      decors/               Un dossier par chapitre : le décor et son CSS
    traversee/              Le train, le panneau de gare, la scène de la traversée
      JeuPingu.tsx          Le vestiaire de Pingu (règles dans jeu-pingu.js)
    options/                Les réglages et leur aperçu
  layouts/                  En-tête, pied de page, application des options
  ui/                       Composants partagés (photo scotchée)

lib/
  chapitres.ts              Le texte de tous les chapitres
  train.ts                  Les étapes, événements et traductions du train
  parcours.ts               L'ordre du récit (« chapitre suivant »)
  options.ts                Lecture et enregistrement des options

public/illustrations/       Les images du site (WebP)
```

Les dossiers `demo-animations/` et `voyageur-2046/` sont des prototypes en HTML réalisés au début de la nuit. Ils ne font pas partie du site.

---

## Modifier l'histoire

Tout le texte du récit est rassemblé dans deux fichiers. Aucun composant n'est à toucher pour changer ce que dit le rescapé.

- **`lib/chapitres.ts`** : un objet par chapitre, avec son titre, son année, son lieu, l'émotion du rescapé et ses répliques.
- **`lib/train.ts`** : les étapes de la traversée, avec pour chacune la réplique, la langue, l'état du réseau, les remous et l'événement annoncé.

L'ordre du récit est calculé dans **`lib/parcours.ts`** : le chapitre train se place après le chapitre indiqué par `TRAIN_APRES`.

Chaque décor reçoit le numéro de la réplique en cours. Pour faire réagir un décor à une nouvelle réplique, il suffit d'ajouter une règle dans son fichier CSS, par exemple :

```css
.cl-decor[data-etape="4"] .cl-soleil {
  translate: 0 40vh;
}
```

---

## Limites connues

- **Pas encore de service worker** : le récit continue sans réseau une fois la page ouverte, mais il faut être en ligne pour ouvrir une page qu'on n'a pas encore chargée.
- **Images** : en hors ligne complet, une photo jamais affichée auparavant peut manquer ; le récit, lui, reste lisible.

---

## Équipe et crédits

Réalisé avec amour et passion par :

- **Bastien Cousin**
- **Pierre Deldalle**

Tous les deux étudiants en 3e année de BUT Informatique à l'IUT du Littoral Côte d'Opale, à Calais.

**Images** : les photos proviennent de [Freepik](https://www.freepik.com) et sont des images gratuites. Les décors sont dessinés en CSS.

**Remerciements**

- L'IUT du Littoral Côte d'Opale, pour son accueil dans les salles de classe ;
- Rémi Synave et Léo Dehame ;
- Nathan, pour son soutien émotionnel à 3 h du matin.

Les détails complets sont sur la page `/credits` du site.

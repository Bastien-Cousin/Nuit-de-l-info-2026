"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Chapitre } from "@/lib/chapitres";
// Chaque décor a son dossier dans decors/, numéroté comme le chapitre (le .tsx et son .css ensemble)
import DecorSalleIut from "./decors/0-salle-iut/DecorSalleIut";
import DecorMusee from "./decors/1-musee-ia/DecorMusee";
import DecorParis from "./decors/2-paris-hologramme/DecorParis";
import DecorMotsDePasse from "./decors/3-mots-de-passe/DecorMotsDePasse";
import DecorTravailEcole from "./decors/4-metiers-ecole/DecorTravailEcole";
import DecorTeleportation from "./decors/5-teleportation/DecorTeleportation";
import DecorRechauffement from "./decors/6-rechauffement/DecorRechauffement";
import DecorClimatGueri from "./decors/7-climat-gueri/DecorClimatGueri";
import DecorBilan from "./decors/8-bilan/DecorBilan";
import Dialogue from "./Dialogue";

// Un décor par chapitre, choisi grâce au champ "decor" de lib/chapitres.ts
const DECORS = {
  "salle-iut": DecorSalleIut,
  "musee-ia": DecorMusee,
  "paris-hologramme": DecorParis,
  "sans-mot-de-passe": DecorMotsDePasse,
  "metiers-ia": DecorTravailEcole,
  teleportation: DecorTeleportation,
  rechauffement: DecorRechauffement,
  "climat-gueri": DecorClimatGueri,
  bilan: DecorBilan,
};

type SceneChapitreProps = {
  chapitre: Chapitre;
  suite: { href: string; label: string };
};

// Next garde en mémoire les pages quittées (cacheComponents + <Activity>) : sans rien faire,
// revenir sur un chapitre par un lien ramènerait à la réplique où on s'était arrêté.
// La clé bfcacheId change à chaque arrivée par un lien (le chapitre repart du début)
// mais reste la même avec les boutons Précédent/Suivant du navigateur (on reprend où on en était).
export default function SceneChapitre(props: SceneChapitreProps) {
  const { bfcacheId } = useRouter();
  return <Scene key={bfcacheId} {...props} />;
}

// Relie le décor et la boîte de dialogue : le décor sait à quelle réplique on en est
// et peut changer au fil du récit.
function Scene({ chapitre, suite }: SceneChapitreProps) {
  const [etape, setEtape] = useState(0);
  const Decor = DECORS[chapitre.decor];
  const centree = chapitre.miseEnPage === "centree";

  return (
    <>
      <Decor etape={etape} />

      {/* Boîte de dialogue, au-dessus du footer (centrée pour le bilan) */}
      <div
        className={
          centree
            ? "absolute bottom-[calc(48px+3vh)] left-1/2 z-20 w-[min(90vw,860px)] -translate-x-1/2"
            : "absolute right-[max(5vw,20px)] bottom-[calc(48px+3vh)] left-[max(5vw,20px)] z-20 md:right-auto md:w-[min(62vw,960px)]"
        }
      >
        <Dialogue
          repliques={chapitre.repliques}
          emotion={chapitre.emotion}
          suite={suite}
          onEtape={setEtape}
          centree={centree}
        />
      </div>
    </>
  );
}

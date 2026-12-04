"use client";

import DecorEcole from "./DecorEcole";
import DecorMetiers from "./DecorMetiers";
import "./decor-travail-ecole.css";

// Décor du chapitre 4, en deux scènes qui se succèdent en fondu :
// d'abord l'agence pour l'emploi (plus de métiers pour les humains),
// puis la salle de classe (on n'y apprend plus qu'à prompter).
// Pour chaque réplique : la scène affichée et l'étape de cette scène.
const SCENES: { lieu: "agence" | "ecole"; etape: number }[] = [
  { lieu: "agence", etape: 0 }, // le conseiller est une IA
  { lieu: "agence", etape: 1 }, // tous les métiers passent à l'IA, les humains s'assoient
  { lieu: "ecole", etape: 1 }, // l'école suit : il ne reste que le promptage
  { lieu: "ecole", etape: 2 }, // « Ça sert à quoi, m'sieur ? »
  { lieu: "ecole", etape: 3 }, // la lettre écrite à la main
];

export default function DecorTravailEcole({ etape }: { etape: number }) {
  const scene = SCENES[Math.min(etape, SCENES.length - 1)];
  const agence = scene.lieu === "agence";

  return (
    <>
      {/* La scène cachée garde l'étape qui la relie à l'autre : l'agence reste « tout IA »,
          la classe attend avec son vieil emploi du temps à la craie */}
      <div className="tr-scene" data-visible={agence}>
        <DecorMetiers etape={agence ? scene.etape : 1} />
      </div>
      <div className="tr-scene" data-visible={!agence}>
        <DecorEcole etape={agence ? 0 : scene.etape} />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import SceneTrain from "@/components/features/traversee/SceneTrain";
import { chapitreSuivant } from "@/lib/chapitres";
import { TRAIN, TRAIN_APRES } from "@/lib/train";

// Chapitre train : la traversée sous la Manche (défi Getlink).
// Une page à part, car ce chapitre a sa propre mise en scène : coupure de réseau,
// mode sombre, remous, contrôle en anglais et pause en famille.
export const metadata: Metadata = {
  title: `Chapitre train : ${TRAIN.titre.fr}`,
};

export default function PageTrain() {
  // Après le train, le récit reprend au chapitre qui suit celui d'avant le train
  const suivant = chapitreSuivant(TRAIN_APRES);
  const suite = suivant
    ? { href: `/chapitres/${suivant.numero}`, label: `Chapitre ${suivant.numero}` }
    : { href: "/", label: "Retour au menu" };

  return (
    <main className="relative min-h-dvh flex-1 overflow-hidden">
      {/* Pas de silhouette ici : le rescapé est dans le train. La place à droite sert au carnet. */}
      <SceneTrain suite={suite} />
    </main>
  );
}

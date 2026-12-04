import type { Metadata } from "next";
import SceneTrain from "@/components/features/traversee/SceneTrain";
import { suiteDe } from "@/lib/parcours";
import { TRAIN } from "@/lib/train";

// Chapitre train : la traversée sous la Manche (défi Getlink).
// Une page à part, car ce chapitre a sa propre mise en scène : coupure de réseau,
// mode sombre, remous, contrôle en anglais et pause en famille.
export const metadata: Metadata = {
  title: `Chapitre train : ${TRAIN.titre.fr}`,
};

export default function PageTrain() {
  // Après le train : le bilan
  const suite = suiteDe("train");

  return (
    <main className="relative min-h-dvh flex-1 overflow-hidden">
      {/* Pas de silhouette ici : le rescapé est dans le train. La place à droite sert au carnet. */}
      <SceneTrain suite={suite} />
    </main>
  );
}

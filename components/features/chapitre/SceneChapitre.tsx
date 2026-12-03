"use client";

import { useState } from "react";
import type { Chapitre } from "@/lib/chapitres";
import DecorMusee from "./DecorMusee";
import Dialogue from "./Dialogue";

type SceneChapitreProps = {
  chapitre: Chapitre;
  suite: { href: string; label: string };
};

// Relie le décor et la boîte de dialogue : le décor sait à quelle réplique on en est
// et peut changer au fil du récit.
export default function SceneChapitre({ chapitre, suite }: SceneChapitreProps) {
  const [etape, setEtape] = useState(0);

  return (
    <>
      {chapitre.decor === "musee-ia" && <DecorMusee etape={etape} />}

      {/* Boîte de dialogue, au-dessus du footer */}
      <div className="absolute right-[max(5vw,20px)] bottom-[calc(48px+3vh)] left-[max(5vw,20px)] z-20 md:right-auto md:w-[min(62vw,960px)]">
        <Dialogue repliques={chapitre.repliques} emotion={chapitre.emotion} suite={suite} onEtape={setEtape} />
      </div>
    </>
  );
}

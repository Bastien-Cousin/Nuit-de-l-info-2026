import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { PARCOURS, type EtapeParcours } from "@/lib/parcours";
import "./chapitres.css";

export const metadata: Metadata = {
  title: "Choisir le chapitre | Rescapé de 2046",
  description: "Les chapitres du récit du rescapé, de la Nuit de l’Info 2026 jusqu’en 2046.",
};

// Ce qu'on voit par la fenêtre de chaque chapitre : le ciel (haut, bas), un astre éventuel,
// des étoiles la nuit, et la couleur de la ville en ombre chinoise.
type Vue = { ciel: [string, string]; astre?: string; etoiles?: boolean; ville: string };

const VUES: Record<EtapeParcours["decor"], Vue> = {
  "salle-iut": { ciel: ["#070b16", "#1b2747"], astre: "#e9e4d2", etoiles: true, ville: "#05070d" },
  "musee-ia": { ciel: ["#140b26", "#3b2466"], etoiles: true, ville: "#0b0714" },
  "paris-hologramme": { ciel: ["#04121f", "#0e4660"], astre: "#bfefff", etoiles: true, ville: "#03101a" },
  "sans-mot-de-passe": { ciel: ["#06140f", "#174a34"], ville: "#04100b" },
  "metiers-ia": { ciel: ["#24170c", "#7a5426"], astre: "#ffcf7a", ville: "#160e07" },
  teleportation: { ciel: ["#0d1230", "#4a3a9a"], etoiles: true, ville: "#080a1c" },
  rechauffement: { ciel: ["#4a1406", "#e0662a"], astre: "#ffd27a", ville: "#2a0c04" },
  "climat-gueri": { ciel: ["#5fa8d8", "#cfeaf2"], astre: "#fff3c4", ville: "#2f5a32" },
  train: { ciel: ["#0b1f33", "#1d5878"], ville: "#04101a" },
  bilan: { ciel: ["#1d2148", "#f2b27a"], astre: "#ffe2a8", ville: "#141018" },
};

// Quelques étoiles, toujours aux mêmes places (pas d'aléatoire : le rendu serveur et client doivent être identiques)
const ETOILES = [
  [12, 14], [28, 8], [44, 20], [63, 11], [81, 17], [20, 30], [55, 33], [74, 27], [90, 6], [36, 40],
];

export default function PageChapitres() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-[max(5vw,20px)] pt-[clamp(20px,4vh,44px)] pb-36 sm:pb-28">
      <Link
        href="/"
        className="font-titre text-xs tracking-[0.2em] text-foreground/50 uppercase transition-colors hover:text-foreground"
      >
        ‹ Menu
      </Link>

      <p className="mt-5 flex items-center gap-3 text-xs tracking-[0.28em] text-accent uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        Journal de bord · 2026 → 2046
      </p>
      <h1 className="mt-2 font-titre text-[clamp(28px,3.2vw,52px)] leading-tight text-foreground uppercase [text-shadow:0_0_28px_var(--halo)]">
        Choisir le chapitre
      </h1>

      <ol className="mt-[clamp(24px,5vh,48px)] grid grid-cols-2 gap-x-[clamp(14px,2vw,28px)] gap-y-[clamp(22px,4vh,40px)] sm:grid-cols-3 lg:grid-cols-5">
        {PARCOURS.map((etape) => {
          const vue = VUES[etape.decor];
          return (
            <li key={etape.cle}>
              <Link href={etape.href} className="fc-lien group block outline-none">
                {/* La fenêtre : ce qu'on voit dehors à ce moment du récit */}
                <div
                  aria-hidden="true"
                  className="fc-fenetre"
                  style={
                    {
                      "--ciel-haut": vue.ciel[0],
                      "--ciel-bas": vue.ciel[1],
                      "--astre": vue.astre ?? "transparent",
                      "--ville": vue.ville,
                    } as CSSProperties
                  }
                >
                  {vue.etoiles &&
                    ETOILES.map(([x, y], i) => (
                      <span key={i} className="fc-etoile" style={{ left: `${x}%`, top: `${y}%` }} />
                    ))}
                  {vue.astre && <span className="fc-astre" />}
                  <span className="fc-ville" />
                  <span className="fc-annee">{etape.annee}</span>
                  <span className="fc-montant fc-montant-v" />
                  <span className="fc-montant fc-montant-h" />
                </div>

                <p className="mt-3 text-[11px] tracking-[0.24em] text-accent uppercase">{etape.etiquette}</p>
                <p className="mt-1 font-titre text-[clamp(14px,1.15vw,18px)] leading-snug text-foreground/85 transition-colors group-hover:text-foreground group-focus-visible:text-foreground">
                  {etape.titre}
                </p>
                {etape.lieu && <p className="mt-1 text-xs text-foreground/45">{etape.lieu}</p>}
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}

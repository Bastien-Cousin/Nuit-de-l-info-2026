"use client";

import Image from "next/image";
import { useRef } from "react";
import tourEiffel from "@/public/illustrations/toureiffel.webp";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-paris.css";

// Décor du chapitre 2 : Paris la nuit, en 2046, devant la tour Aifèl.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. la vraie tour, en photo entière collée dans le carnet ;
//   1. la main du rescapé traverse son pied : une onde apparaît et la photo vacille ;
//   2. pouf, la photo disparaît : ce n'est qu'un hologramme en fil de fer (démontée en 2030) ;
//   3. les projecteurs s'allument et la redessinent de bas en haut ;
//   4. on la repeint en changeant une ligne de code : ses couleurs défilent.

// Silhouette de la tour dans un repère 200 × 400 : sommet, 2e étage, 1er étage, puis les pieds et l'arche
const TOUR =
  "M100 0 L101 20 L104 20 L112 140 L118 140 L118 148 L114 148 L134 230 L142 230 L142 240 L138 240 L185 400 L150 400 Q100 285 50 400 L15 400 L62 240 L58 240 L58 230 L66 230 L86 148 L82 148 L82 140 L88 140 L96 20 L99 20 Z";

// Masque à la forme de la tour : les lignes de balayage ne débordent pas de la silhouette
const MASQUE_TOUR = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 400'><path d='${TOUR}'/></svg>`,
)}")`;

// Lignes de structure (étages et poutres) dessinées par-dessus
const STRUCTURE = [
  "M82 140 H118 M82 148 H118",
  "M58 230 H142 M58 240 H142",
  "M96 20 L112 140 M104 20 L88 140",
  "M86 148 L134 230 M114 148 L66 230",
  "M62 240 L150 400 M138 240 L50 400",
];

const ETOILES = Array.from({ length: 35 }, (_, i) => {
  const r = alea(900 + i);
  return { x: r() * 100, y: r() * 45, taille: 1 + r(), duree: 3 + r() * 5, delai: -r() * 8 };
});

// Les toits de Paris, avec quelques fenêtres allumées
const IMMEUBLES = Array.from({ length: 18 }, (_, i) => {
  const r = alea(1000 + i);
  return {
    largeur: 4 + r() * 4,
    hauteur: 6 + r() * 9,
    fenetres: Array.from({ length: 3 + Math.floor(r() * 4) }, () => ({ x: 10 + r() * 75, y: 35 + r() * 55 })),
  };
});

// Paillettes réparties dans la silhouette (plus la hauteur est grande, plus la tour est large)
const PAILLETTES = Array.from({ length: 24 }, (_, i) => {
  const r = alea(1100 + i);
  const y = 5 + r() * 90;
  const demiLargeur = 2 + (y / 100) * 38;
  return { x: 50 + (r() * 2 - 1) * demiLargeur, y, delai: -r() * 1.8 };
});

const ARBRES = [
  { left: "34vw", largeur: "5vw", hauteur: "6vh" },
  { left: "39vw", largeur: "6vw", hauteur: "7vh" },
  { left: "44.5vw", largeur: "4vw", hauteur: "5vh" },
  { left: "63vw", largeur: "5vw", hauteur: "6.5vh" },
  { left: "67.5vw", largeur: "6vw", hauteur: "7vh" },
];

// Position des projecteurs et inclinaison de leur faisceau vers la tour
const PROJECTEURS = [
  { left: "47vw", angle: 14 },
  { left: "53vw", angle: 4 },
  { left: "59vw", angle: -6 },
  { left: "65vw", angle: -16 },
];

export default function DecorParis({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="ph-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le ciel de Paris */}
      <div className="ph-couche ph-ciel" style={profondeur(3)}>
        {ETOILES.map((e, i) => (
          <span
            key={i}
            className="ph-etoile"
            style={{
              left: `${e.x}%`,
              top: `${e.y}%`,
              width: e.taille,
              height: e.taille,
              animationDuration: `${e.duree}s`,
              animationDelay: `${e.delai}s`,
            }}
          />
        ))}
      </div>

      {/* 2. Les toits de Paris à l'horizon */}
      <div className="ph-couche" style={profondeur(6)}>
        <div className="absolute inset-x-0 top-0 flex h-[58vh] items-end justify-between">
          {IMMEUBLES.map((im, i) => (
            <div key={i} className="ph-immeuble" style={{ width: `${im.largeur}vw`, height: `${im.hauteur}vh` }}>
              {im.fenetres.map((f, j) => (
                <span key={j} className="ph-fenetre" style={{ left: `${f.x}%`, top: `${f.y}%` }} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. La tour Aifèl : la photo, la version dorée et la version hologramme */}
      <div className="ph-couche ph-couche-tour" style={profondeur(11)}>
        <div className="ph-tour">
          <span className="ph-phare" />

          {/* La vraie tour, en photo entière collée dans le carnet */}
          <div className="ph-photo">
            <Image src={tourEiffel} alt="" preload className="ph-photo-image" sizes="(max-width: 767px) 30vw, 16vw" />
          </div>
          <span className="ph-pouf" />

          <svg viewBox="0 0 200 400" className="ph-reelle">
            <defs>
              <pattern id="ph-treillis-or" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <path d="M0 0 V8 M0 0 H8" stroke="rgba(255,196,110,0.55)" strokeWidth="1.2" />
              </pattern>
            </defs>
            <path d={TOUR} fill="#3b2914" />
            <path d={TOUR} fill="url(#ph-treillis-or)" />
            {STRUCTURE.map((d, i) => (
              <path key={i} d={d} stroke="rgba(255,200,120,0.8)" strokeWidth="1.5" fill="none" />
            ))}
          </svg>

          <svg viewBox="0 0 200 400" className="ph-holo">
            <defs>
              <pattern id="ph-treillis-holo" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <path d="M0 0 V10 M0 0 H10" stroke="rgba(95,212,232,0.45)" strokeWidth="0.8" />
              </pattern>
            </defs>
            <path d={TOUR} fill="url(#ph-treillis-holo)" stroke="rgb(95,212,232)" strokeWidth="1.5" />
            {STRUCTURE.map((d, i) => (
              <path key={i} d={d} stroke="rgba(95,212,232,0.9)" strokeWidth="1" fill="none" />
            ))}
          </svg>
          <div className="ph-balayage" style={{ maskImage: MASQUE_TOUR, WebkitMaskImage: MASQUE_TOUR }} />

          {PAILLETTES.map((p, i) => (
            <span key={i} className="ph-paillette" style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${p.delai}s` }} />
          ))}

          <span className="ph-onde" />
          <span className="ph-onde" />
        </div>

      </div>

      {/* 4. Le Champ-de-Mars : arbres, projecteurs et la Seine */}
      <div className="ph-couche" style={profondeur(16)}>
        <div className="ph-sol" />
        {ARBRES.map((a, i) => (
          <span key={i} className="ph-arbre" style={{ left: a.left, width: a.largeur, height: a.hauteur }} />
        ))}
        {PROJECTEURS.map((p, i) => (
          <div key={i} className="ph-projecteur" style={{ left: p.left }}>
            <span className="ph-faisceau" style={{ transform: `rotate(${p.angle}deg)`, animationDelay: `${-i * 1.5}s` }} />
          </div>
        ))}
        <div className="ph-seine" />

        {/* Fiches de notes scotchées, au premier plan pour rester lisibles */}
        <div className="fiche ph-etiquette ph-etiquette-demontage">
          <p className="fiche-titre">2030 · tour démontée</p>
          <p>18 038 pièces recyclées</p>
          <p>remplacée par : hologramme</p>
        </div>
        <div className="fiche ph-etiquette ph-etiquette-code">
          <p>tour.couleur = &quot;arc-en-ciel&quot;;</p>
        </div>
      </div>

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="ph-vignette absolute inset-0" />
    </div>
  );
}

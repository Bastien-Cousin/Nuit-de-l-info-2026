"use client";

import { useRef } from "react";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-teleportation.css";

// Décor du chapitre 5 : la cour de l'école à la tombée de la nuit, et la cabine de téléportation.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. la sonnerie retentit, les élèves se mettent en rang devant le portail encore au repos ;
//   1. le portail s'allume, un colis se téléporte d'un socle à l'autre : « colis ✓ sandwich ✓ humain ✓ » ;
//   2. la file avance : chaque élève entre, éclair de lumière, et réapparaît chez lui dans la ville au loin ;
//   3. plus d'embouteillages, plus de retards : le panneau fait le bilan ;
//   4. la dernière élève fait un signe, disparaît, revient chercher sa lettre oubliée, et repart.

const ETOILES = Array.from({ length: 32 }, (_, i) => {
  const r = alea(1600 + i);
  return { x: r() * 100, y: r() * 40, taille: 1 + r(), duree: 3 + r() * 5, delai: -r() * 8 };
});

// Maisons de la ville au loin, où les élèves réapparaissent
const MAISONS = Array.from({ length: 16 }, (_, i) => {
  const r = alea(1700 + i);
  return { largeur: 2.5 + r() * 3, hauteur: 3 + r() * 7, fenetre: r() > 0.4 };
});

// Arrivées : un éclair sur une maison au loin, au rythme des départs (une toutes les 1,6 s)
const ARRIVEES = [12, 31, 47, 66, 83].map((x, i) => ({ x, delai: -i * 1.6 }));

const ELEVES = [0, 1, 2, 3, 4];

const PANNEAUX: Record<number, string[]> = {
  1: ["Téléportation · depuis 2035", "colis ✓", "sandwich ✓", "humain ✓"],
  3: ["Bilan des trajets", "embouteillages : 0", "retards de train : 0", "« j'arrive dans 5 min » : 0", "école → maison : 0,2 s"],
};

export default function DecorTeleportation({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="tp-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le ciel du soir */}
      <div className="tp-couche tp-ciel" style={profondeur(3)}>
        {ETOILES.map((e, i) => (
          <span
            key={i}
            className="tp-etoile"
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

      {/* 2. La ville au loin (où l'on réapparaît) et l'école */}
      <div className="tp-couche" style={profondeur(6)}>
        <div className="tp-ville">
          {MAISONS.map((m, i) => (
            <span key={i} className="tp-maison" style={{ width: `${m.largeur}vw`, height: `${m.hauteur}vh` }}>
              {m.fenetre && <span className="tp-fenetre" />}
            </span>
          ))}
          {ARRIVEES.map((a, i) => (
            <span key={i} className="tp-arrivee" style={{ left: `${a.x}%`, animationDelay: `${a.delai}s` }} />
          ))}
        </div>

        <div className="tp-ecole">
          <span className="tp-cloche" />
          <span className="tp-dring">DRIIIING</span>
          <span className="tp-porte" />
        </div>
      </div>

      {/* 3. La cabine de téléportation */}
      <div className="tp-couche" style={profondeur(11)}>
        <div className="tp-portail">
          <span className="tp-vortex" />
          <span className="tp-anneau" />
          <span className="tp-anneau tp-anneau-2" />
        </div>
        <span className="tp-socle" />
      </div>

      {/* 4. La cour : sol, file d'élèves, socles à colis et la dernière élève */}
      <div className="tp-couche" style={profondeur(16)}>
        <div className="tp-sol" />

        {ELEVES.map((i) => (
          <span key={i} className="tp-eleve" style={{ animationDelay: `${-i * 1.6}s` }} />
        ))}

        <span className="tp-pad tp-pad-1" />
        <span className="tp-pad tp-pad-2" />
        <span className="tp-colis" />

        <span className="tp-derniere" />
        <span className="tp-eclair" />
        <span className="tp-lettre" />

        {Object.entries(PANNEAUX).map(([n, lignes]) => (
          <div key={n} className={`fiche tp-panneau ${etape === Number(n) ? "tp-actif" : ""}`}>
            {lignes.map((l, i) => (
              <p key={l} className={i === 0 ? "fiche-titre" : ""}>
                {l}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="tp-vignette absolute inset-0" />
    </div>
  );
}

"use client";

import { useRef } from "react";
import { profondeur, useParallaxe } from "../decor-utils";
import "./decor-ecole.css";

// Décor de la seconde partie du chapitre 4 : une salle de classe de 2046, où l'on n'apprend plus qu'à prompter.
// Le tableau raconte ce qui se passe (étape choisie par DecorTravailEcole.tsx) :
//   0. le vieil emploi du temps à la craie : maths, français, histoire, anglais ;
//   1. le tableau devient un écran et toutes les heures deviennent « promptage » ;
//   2. une élève demande à quoi servent les autres matières (sa bulle suffit : le tableau ne change pas) ;
//   3. le rescapé écrit une lettre à la main, la classe se tourne vers lui, toute réchauffée.

const TABLEAU: { titre: string; lignes: string[] }[] = [
  { titre: "Lundi", lignes: ["8 h · Maths", "9 h · Français", "10 h · Histoire", "11 h · Anglais"] },
  { titre: "Lundi", lignes: ["8 h · Promptage", "9 h · Promptage", "10 h · Promptage", "11 h · Promptage"] },
  { titre: "Lundi", lignes: ["8 h · Promptage", "9 h · Promptage", "10 h · Promptage", "11 h · Promptage"] },
  { titre: "Lundi", lignes: ["8 h · Promptage", "9 h · Promptage", "10 h · Promptage", "11 h · ✉ lettre à la main"] },
];

// Élèves vus de dos : rang du fond (petits) puis rang de devant (grands)
const RANGS = [
  { classe: "ec-rang-fond", eleves: 6 },
  { classe: "ec-rang-devant", eleves: 4 },
];

export default function DecorEcole({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  const tableau = TABLEAU[Math.min(etape, TABLEAU.length - 1)];

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="ec-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le mur de la classe, avec une affiche et l'horloge */}
      <div className="ec-couche ec-mur" style={profondeur(3)}>
        <div className="ec-affiche">
          <p>Bien prompter,</p>
          <p>c&apos;est bien vivre.</p>
          <span>— ministère du Promptage</span>
        </div>
        <div className="ec-horloge">
          <span className="ec-aiguille ec-heures" />
          <span className="ec-aiguille ec-minutes" />
        </div>
      </div>

      {/* 2. Le tableau : à la craie au début, puis écran d'IA */}
      <div className="ec-couche" style={profondeur(8)}>
        <div className="ec-tableau">
          {/* key : seule une ligne qui change se réécrit à la craie */}
          <p key={tableau.titre} className="ec-titre ec-craie">
            {tableau.titre}
          </p>
          {tableau.lignes.map((l, i) => (
            <p key={`${i}-${l}`} className="ec-craie" style={{ animationDelay: `${0.15 + i * 0.22}s` }}>
              {l}
            </p>
          ))}
          <span className="ec-brosse" />
        </div>
      </div>

      {/* 3. Les élèves, de dos, chacun devant sa tablette */}
      <div className="ec-couche" style={profondeur(12)}>
        <div className="ec-sol" />
        {RANGS.map((rang) => (
          <div key={rang.classe} className={`ec-rang ${rang.classe}`}>
            {Array.from({ length: rang.eleves }, (_, i) => (
              <span key={i} className="ec-eleve" style={{ animationDelay: `${-i * 0.9}s` }}>
                {rang.classe === "ec-rang-devant" && i === 1 && <span className="ec-bulle">Ça sert à quoi, m&apos;sieur ?</span>}
              </span>
            ))}
            <span className="ec-pupitre" />
          </div>
        ))}
      </div>

      {/* 4. Premier plan : la lettre écrite à la main */}
      <div className="ec-couche" style={profondeur(16)}>
        <div className="ec-feuille ec-lettre">
          <p className="ec-ecriture">Chers élèves de 2046,</p>
          <p className="ec-ecriture">en 2026, on écrivait comme ça.</p>
          <p className="ec-ecriture">Avec la main. Et parfois des fautes.</p>
          <span className="ec-stylo" />
        </div>
      </div>

      {/* Lumière chaude de la fin */}
      <div className="ec-chaleur" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="ec-vignette absolute inset-0" />
    </div>
  );
}

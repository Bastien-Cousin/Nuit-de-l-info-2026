"use client";

import { useRef } from "react";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-bilan.css";

// Décor du chapitre 8 : le bilan. Retour dans la salle de l'IUT, à 6 heures du matin.
// Le rescapé est au centre, devant la fenêtre. De chaque côté, un tableau en liège où il épingle son bilan.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. la salle dans la nuit, les tableaux vides, l'horloge affiche 6 h ;
//   1. à gauche, ce que 2046 a réussi ;
//   2. à droite, ce que 2046 a coûté ;
//   3. « climat réparé » est entouré en rouge : … sans nous ?
//   4. le jour commence à se lever : le futur n'est pas encore écrit ;
//   5. des conseils sont collés sur les fiches qu'ils concernent ;
//   6. le soleil se lève sur la ville de 2026.

type Fiche = { texte: string; conseil?: string };

const REUSSI: Fiche[] = [
  { texte: "Maladies guéries" },
  { texte: "Plus d'embouteillages" },
  { texte: "Climat réparé", conseil: "vérifiez ce qu'elle dit" },
];

const COUTE: Fiche[] = [
  { texte: "Métiers disparus" },
  { texte: "École du promptage", conseil: "apprenez à penser seuls" },
  { texte: "IA qui écoutent tout", conseil: "protégez vos données" },
  { texte: "Serveurs qui chauffent la planète" },
];

const ETOILES = Array.from({ length: 26 }, (_, i) => {
  const r = alea(3100 + i);
  return { x: r() * 100, y: r() * 55, taille: 1 + r() * 1.2, delai: -r() * 5 };
});

// La ville de 2026 au loin, derrière la fenêtre
const IMMEUBLES = Array.from({ length: 14 }, (_, i) => {
  const r = alea(3200 + i);
  return { largeur: 4 + r() * 6, hauteur: 12 + r() * 26, fenetres: r() > 0.3 };
});

function Tableau({ titre, fiches, cote, visible }: { titre: string; fiches: Fiche[]; cote: string; visible: boolean }) {
  return (
    <div className={`bl-tableau bl-${cote}`} data-visible={visible}>
      <p className="bl-tableau-titre">{titre}</p>
      <ul className="bl-fiches">
        {fiches.map((f, i) => (
          <li
            key={f.texte}
            className={f.texte === "Climat réparé" ? "fiche bl-fiche bl-climat" : "fiche bl-fiche"}
            style={{ transitionDelay: `${0.3 + i * 0.45}s` }}
          >
            <span className="bl-signe">{cote === "gauche" ? "✓" : "✗"}</span> {f.texte}
            {f.texte === "Climat réparé" && <span className="bl-entoure">… sans nous ?</span>}
            {f.conseil && <span className="bl-conseil">→ {f.conseil}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DecorBilan({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      data-question={etape >= 3}
      data-aube={etape >= 4}
      data-conseils={etape >= 5}
      data-lever={etape >= 6}
      className="bl-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le mur de la salle, la fenêtre et la ville de 2026 qui s'éveille */}
      <div className="bl-couche bl-mur" style={profondeur(3)}>
        <div className="bl-fenetre">
          <div className="bl-ciel" />
          <div className="bl-ciel-aube" />
          <div className="bl-ciel-jour" />
          {ETOILES.map((s, i) => (
            <span
              key={i}
              className="bl-etoile"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.taille, height: s.taille, animationDelay: `${s.delai}s` }}
            />
          ))}
          <span className="bl-soleil" />
          <div className="bl-ville">
            {IMMEUBLES.map((m, i) => (
              <span key={i} className="bl-immeuble" style={{ width: `${m.largeur}%`, height: `${m.hauteur}%` }}>
                {m.fenetres && <span className="bl-lumieres" />}
              </span>
            ))}
          </div>
          {/* Montants de la fenêtre */}
          <span className="bl-montant bl-montant-v" />
          <span className="bl-montant bl-montant-h" />
        </div>

        {/* L'horloge de la salle : 6 h, et les minutes passent au fil du récit */}
        <div className="bl-horloge">
          <span className="bl-aiguille bl-heures" />
          <span className="bl-aiguille bl-minutes" style={{ rotate: `${etape * 12}deg` }} />
        </div>
      </div>

      {/* 2. Les deux tableaux du bilan */}
      <div className="bl-couche" style={profondeur(8)}>
        <Tableau titre="Ce que 2046 a réussi" fiches={REUSSI} cote="gauche" visible={etape >= 1} />
        <Tableau titre="Ce que 2046 a coûté" fiches={COUTE} cote="droite" visible={etape >= 2} />
      </div>

      {/* 3. La lumière du matin qui entre par la fenêtre */}
      <div className="bl-rayons" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="bl-vignette absolute inset-0" />
    </div>
  );
}

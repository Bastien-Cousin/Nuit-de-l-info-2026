"use client";

import { useRef } from "react";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-musee.css";

// Décor du chapitre 1 : le rescapé est dans un musée de 2046, la nuit,
// devant la vitrine du premier serveur de MiaouGTP « Pluton 1.6.87.8b », la mise à jour qui a tout changé.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. la salle est dans la pénombre, la ville de 2046 vit derrière la baie vitrée ;
//   1. la mise à jour « Pluton » s'installe : le serveur s'allume ;
//   2. Pluton, la planète rétrogradée en 2006, apparaît dans le ciel… avec sa revanche ;
//   3. un hologramme affiche ce que l'IA a accompli ;
//   4. le projecteur du musée s'allume sur la vitrine.

const ETOILES = Array.from({ length: 60 }, (_, i) => {
  const r = alea(10 + i);
  return { x: r() * 100, y: r() * 40, taille: 1 + r() * 1.4, duree: 2.5 + r() * 5, delai: -r() * 8 };
});

// La ville : des immeubles de hauteurs variées, avec quelques fenêtres allumées
const IMMEUBLES = Array.from({ length: 16 }, (_, i) => {
  const r = alea(100 + i);
  return {
    largeur: 3 + r() * 4,
    hauteur: 7 + r() * 24,
    lumieres: Array.from({ length: 4 + Math.floor(r() * 6) }, () => ({
      x: 10 + r() * 75,
      y: 6 + r() * 85,
      couleur: r() > 0.25 ? "#e6b878" : "#5fd4e8",
      clignote: r() > 0.6,
      delai: -r() * 9,
    })),
  };
});

const VEHICULES = [
  { top: "18vh", duree: 24, delai: -3, retour: false },
  { top: "27vh", duree: 33, delai: -18, retour: true },
  { top: "36vh", duree: 19, delai: -9, retour: false },
];

// Diodes du serveur exposé
const LEDS = Array.from({ length: 14 }, (_, i) => {
  const r = alea(300 + i);
  return { x: 15 + Math.floor(r() * 3) * 30, y: 6 + i * 6.5, couleur: r() > 0.3 ? "#5fd4e8" : "#7be08a", delai: -r() * 3 };
});

const POUSSIERES = Array.from({ length: 12 }, (_, i) => {
  const r = alea(400 + i);
  return { x: 46 + r() * 14, y: 12 + r() * 45, duree: 8 + r() * 8, delai: -r() * 10 };
});

// Ce que l'hologramme affiche à la réplique 4
const HOLOGRAMME = ["> remède trouvé ✓", "> remède trouvé ✓", "> bug corrigé ✓", "> bug corrigé ✓", "> bug 404… introuvable"];

export default function DecorMusee({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);

  useParallaxe(racine);

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-reveil={etape >= 1}
      data-maj={etape === 1}
      data-pluton={etape === 2}
      data-holo={etape === 3}
      data-expose={etape >= 4}
      className="dm-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le ciel de 2046 et la lune */}
      <div className="dm-couche dm-ciel" style={profondeur(3)}>
        {ETOILES.map((e, i) => (
          <span
            key={i}
            className="dm-etoile"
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
        <div className="dm-lune" />

        {/* Pluton, petite planète au grand cœur… et à la rancune tenace */}
        <div className="dm-pluton">
          <span className="dm-coeur" />
        </div>
      </div>

      {/* 2. La ville, ses fenêtres allumées et ses véhicules volants */}
      <div className="dm-couche" style={profondeur(7)}>
        <div className="absolute inset-x-0 top-0 flex h-[60vh] items-end justify-between px-[4vw]">
          {IMMEUBLES.map((im, i) => (
            <div key={i} className="dm-immeuble" style={{ width: `${im.largeur}vw`, height: `${im.hauteur}vh` }}>
              {im.lumieres.map((l, j) => (
                <span
                  key={j}
                  className={`dm-lumiere ${l.clignote ? "dm-clignote" : ""}`}
                  style={{ left: `${l.x}%`, top: `${l.y}%`, color: l.couleur, animationDelay: `${l.delai}s` }}
                />
              ))}
            </div>
          ))}
        </div>
        {VEHICULES.map((v, i) => (
          <span
            key={i}
            className={`dm-vehicule ${v.retour ? "dm-retour" : ""}`}
            style={{ top: v.top, animationDuration: `${v.duree}s`, animationDelay: `${v.delai}s` }}
          />
        ))}
      </div>

      {/* 3. La salle du musée : mur avec sa grande baie vitrée, et le sol */}
      <div className="dm-couche" style={profondeur(12)}>
        <div className="dm-baie" />
        <div className="dm-sol" />
      </div>

      {/* 4. La vitrine du premier serveur, son projecteur et son hologramme */}
      <div className="dm-couche" style={profondeur(18)}>
        <div className="dm-faisceau" />
        {POUSSIERES.map((p, i) => (
          <span
            key={i}
            className="dm-poussiere"
            style={{ left: `${p.x}vw`, top: `${p.y}vh`, animationDuration: `${p.duree}s`, animationDelay: `${p.delai}s` }}
          />
        ))}

        <div className="dm-vitrine">
          <div className="dm-aura" />
          <div className="dm-verre">
            <div className="dm-serveur">
              {LEDS.map((l, i) => (
                <span
                  key={i}
                  className="dm-led"
                  style={{ left: `${l.x}%`, top: `${l.y}%`, color: l.couleur, animationDelay: `${l.delai}s` }}
                />
              ))}
            </div>
          </div>
          <div className="dm-socle">
            <span className="dm-cartel">2028 · MiaouGTP « Pluton 1.6.87.8b »</span>
          </div>
        </div>

        {/* Étiquette de Pluton : au premier plan pour ne pas passer derrière les montants de la baie */}
        <div className="fiche dm-pluton-etiquette">
          <p className="fiche-titre">Pluton · rétrogradée en 2006</p>
          <p>revanche : 2028 ✓</p>
        </div>

        {/* Notification de la mise à jour */}
        <div className="fiche dm-maj">
          <p className="fiche-titre">Mise à jour installée ✓</p>
          <p>MiaouGTP « Pluton 1.6.87.8b »</p>
          <p>nouveauté : se réécrit tout seul</p>
          <p className="dm-maj-barre">
            <span />
          </p>
        </div>

        <div className="dm-holo">
          {HOLOGRAMME.map((ligne, i) => (
            <p key={i} style={{ transitionDelay: `${0.4 + i * 0.5}s` }}>
              {ligne}
            </p>
          ))}
        </div>
      </div>

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="dm-vignette absolute inset-0" />
    </div>
  );
}

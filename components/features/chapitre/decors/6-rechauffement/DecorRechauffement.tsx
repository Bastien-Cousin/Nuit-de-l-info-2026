"use client";

import { useRef, type CSSProperties } from "react";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-rechauffement.css";

// Décor du chapitre 6 : une ville française en plein été 2046, et les centres de données des IA à l'horizon.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. un soir d'été encore agréable : la croix de la pharmacie affiche 32° ;
//   1. les centres de données s'activent : ventilateurs à fond, panaches de chaleur ;
//   2. le ciel vire au rouge, le soleil grossit, 50° à la pharmacie, l'arbre perd ses feuilles ;
//   3. la balance du progrès : d'un côté le bien, de l'autre le mauvais… et elle penche ;
//   4. la nuit tombe, rouge et inquiétante : la pharmacie n'affiche plus qu'un « ? ».

const TEMPERATURES = ["32°", "38°", "50°", "50°", "?"];

const TOITS = Array.from({ length: 16 }, (_, i) => {
  const r = alea(1800 + i);
  return { largeur: 4 + r() * 4, hauteur: 7 + r() * 8, cheminee: r() > 0.5, fenetres: 2 + Math.floor(r() * 3) };
});

// Feuilles de l'arbre : elles tombent quand la chaleur arrive
const FEUILLES = Array.from({ length: 22 }, (_, i) => {
  const r = alea(1900 + i);
  const angle = r() * Math.PI;
  const rayon = 0.4 + r() * 0.6;
  return {
    x: 50 + Math.cos(angle) * rayon * 48,
    y: 42 - Math.sin(angle) * rayon * 38,
    delai: r() * 1.6,
    derive: (r() * 2 - 1) * 4,
  };
});

const CENTRES = [
  { left: "34vw", largeur: "11vw", hauteur: "11vh" },
  { left: "47vw", largeur: "8vw", hauteur: "8vh" },
  { left: "57vw", largeur: "12vw", hauteur: "13vh" },
];

export default function DecorRechauffement({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  const degres = TEMPERATURES[Math.min(etape, TEMPERATURES.length - 1)];

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="cl-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le ciel et le soleil, qui rougissent au fil du récit */}
      <div className="cl-couche cl-ciel" style={profondeur(3)}>
        <div className="cl-ciel-rouge" />
        <div className="cl-ciel-nuit" />
        <div className="cl-soleil" />
      </div>

      {/* 2. Les centres de données des IA, à l'horizon */}
      <div className="cl-couche" style={profondeur(6)}>
        {CENTRES.map((c, i) => (
          <div key={i} className="cl-centre" style={{ left: c.left, width: c.largeur, height: c.hauteur }}>
            <span className="cl-ventilo" style={{ left: "18%" }} />
            <span className="cl-ventilo" style={{ left: "58%" }} />
            <span className="cl-panache" style={{ left: "18%", animationDelay: `${-i * 0.9}s` }} />
            <span className="cl-panache" style={{ left: "58%", animationDelay: `${-i * 0.9 - 1.6}s` }} />
            <span className="cl-leds" />
          </div>
        ))}
      </div>

      {/* 3. La ville : toits, volets, et la croix de la pharmacie qui affiche la température */}
      <div className="cl-couche" style={profondeur(11)}>
        <div className="cl-ville">
          {TOITS.map((t, i) => (
            <span key={i} className="cl-toit" style={{ width: `${t.largeur}vw`, height: `${t.hauteur}vh` }}>
              {t.cheminee && <span className="cl-cheminee" />}
              {Array.from({ length: t.fenetres }, (_, j) => (
                <span key={j} className="cl-fenetre" style={{ left: `${15 + j * 28}%` }} />
              ))}
            </span>
          ))}
        </div>

        <div className="cl-pharmacie">
          <span className="cl-croix" />
          {/* key : l'affichage se rallume à chaque changement de température */}
          <span key={degres} className="cl-degres">
            {degres}
          </span>
        </div>
      </div>

      {/* 4. Premier plan : sol craquelé, arbre qui sèche, balance du progrès */}
      <div className="cl-couche" style={profondeur(16)}>
        <div className="cl-sol" />

        {/* Fiche des centres de données : au premier plan pour que les toits ne la cachent pas */}
        <div className="fiche cl-etiquette">
          <p className="fiche-titre">centres de données IA · 24 h/24</p>
          <p>électricité ↑ · eau ↑ · chaleur ↑</p>
        </div>

        <div className="cl-arbre">
          <span className="cl-tronc" />
          {FEUILLES.map((f, i) => (
            <span
              key={i}
              className="cl-feuille"
              style={
                {
                  left: `${f.x}%`,
                  top: `${f.y}%`,
                  animationDelay: `${f.delai}s`,
                  "--derive": `${f.derive}vw`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="cl-balance">
          <p className="cl-entete">Le progrès, pesé</p>
          <div className="cl-fleau">
            <span className="cl-plateau cl-bien">
              <span>remèdes ✓</span>
              <span>téléportation ✓</span>
              <span>plus de bouchons ✓</span>
            </span>
            <span className="cl-plateau cl-mal">
              <span>+ 50 °C ✗</span>
              <span>sécheresses ✗</span>
              <span>eau rationnée ✗</span>
            </span>
          </div>
        </div>
      </div>

      {/* Air qui ondule sous la chaleur */}
      <div className="cl-chaleur" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="cl-vignette absolute inset-0" />
    </div>
  );
}

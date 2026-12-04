"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import glace from "@/public/illustrations/glace.webp";
import terre from "@/public/illustrations/terre.webp";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-rechauffement.css";

// Décor du chapitre 6 : la sécheresse de l'été 2037. Un paysage vide : la terre craquelée à perte de vue,
// un arbre mort, la croix d'une pharmacie seule sur son mât, et les centres de données des IA à l'horizon.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. un soir d'été encore agréable : la croix de la pharmacie affiche 32° ;
//   1. les centres de données s'activent : ventilateurs à fond, panaches de chaleur ;
//   2. le ciel vire au rouge, le soleil grossit, 50° à la pharmacie, l'arbre perd ses feuilles,
//      et la photo de la terre desséchée est scotchée dans le carnet ;
//   3. la planète chauffe plus vite : la photo des glaces qui fondent rejoint la première ;
//   4. la nuit tombe, rouge et inquiétante : les photos s'effacent, la pharmacie n'affiche plus qu'un « ? ».

const TEMPERATURES = ["32°", "38°", "50°", "50°", "?"];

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

// Deux centres de données seulement, loin à l'horizon : la sécheresse, c'est le vide
const CENTRES = [
  { left: "calc(30px + 17vw)", largeur: "7vw", hauteur: "7vh" },
  { left: "calc(30px + 26vw)", largeur: "9vw", hauteur: "9vh" },
];

// Les deux photos scotchées dans le carnet, et l'étape où chacune apparaît
const PHOTOS = [
  { image: terre, legende: "La terre, été 2037", etape: 2, classe: "cl-photo-terre" },
  { image: glace, legende: "Les glaces fondent", etape: 3, classe: "cl-photo-glace" },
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

      {/* 2. Les centres de données des IA, au loin */}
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

      {/* 3. La croix de la pharmacie, seule sur son mât, qui affiche la température */}
      <div className="cl-couche" style={profondeur(11)}>
        <div className="cl-pharmacie">
          <span className="cl-croix" />
          {/* key : l'affichage se rallume à chaque changement de température */}
          <span key={degres} className="cl-degres">
            {degres}
          </span>
        </div>
      </div>

      {/* 4. Premier plan : sol craquelé et arbre qui sèche */}
      <div className="cl-couche" style={profondeur(16)}>
        <div className="cl-sol" />

        {/* Fiche des centres de données, au premier plan */}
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
      </div>

      {/* 5. Les photos de la planète qui chauffe, scotchées comme dans un carnet, devant le sol */}
      <div className="cl-couche" style={profondeur(18)}>
        {PHOTOS.map((p) => (
          <figure key={p.legende} className={`cl-photo ${p.classe}`} data-visible={etape >= p.etape && etape < 4}>
            <Image src={p.image} alt="" className="cl-photo-image" sizes="(max-width: 767px) 40vw, 20vw" />
            <figcaption className="cl-photo-legende">{p.legende}</figcaption>
          </figure>
        ))}
      </div>

      {/* Air qui ondule sous la chaleur */}
      <div className="cl-chaleur" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="cl-vignette absolute inset-0" />
    </div>
  );
}

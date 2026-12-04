"use client";

import Image from "next/image";
import { useRef } from "react";
import usineIa from "@/public/illustrations/iatravail.webp";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "./decor-metiers.css";

// Décor de la première partie du chapitre 4 : l'agence pour l'emploi de 2046, devant une ville qui tourne seule.
// (La seconde partie, la salle de classe, est dans DecorEcole.tsx ; DecorTravailEcole.tsx passe de l'une à l'autre.)
// Le grand tableau d'affichage, comme dans une gare, raconte ce qui se passe :
//   0. le rescapé arrive à l'agence : le tableau affiche les métiers qu'il connaît, faits par des humains ;
//   1. les lettres basculent une à une, tout passe à « IA » : les robots accélèrent
//      et les humains, sans travail, viennent s'asseoir sur le banc ;
//      une vraie photo d'usine robotisée est accrochée au tableau avec un trombone, comme une preuve.

type Ligne = [metier: string, qui: string];

const TABLEAU: { titre: string; lignes: Ligne[] }[] = [
  {
    titre: "Offres d'emploi",
    lignes: [
      ["Chauffeur", "humain"],
      ["Médecin", "humain"],
      ["Développeur", "humain"],
      ["Livreur de pizzas", "humain"],
    ],
  },
  {
    titre: "Offres d'emploi",
    lignes: [
      ["Chauffeur", "IA"],
      ["Médecin", "IA"],
      ["Développeur", "IA"],
      ["Livreur de pizzas", "IA"],
    ],
  },
];

const ETOILES = Array.from({ length: 30 }, (_, i) => {
  const r = alea(1400 + i);
  return { x: r() * 100, y: r() * 40, taille: 1 + r(), duree: 3 + r() * 5, delai: -r() * 8 };
});

// Immeubles de bureaux, tous éclairés pareil : personne dedans, seulement des machines
const TOURS = Array.from({ length: 14 }, (_, i) => {
  const r = alea(1500 + i);
  return { largeur: 4 + r() * 4, hauteur: 12 + r() * 20 };
});

const CARTONS = [0, 1, 2, 3, 4, 5];

const PASSANTS = [
  { left: "0", bulle: false },
  { left: "34%", bulle: true },
  { left: "68%", bulle: false },
];

export default function DecorMetiers({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  const tableau = TABLEAU[Math.min(etape, TABLEAU.length - 1)];

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="te-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le ciel du soir */}
      <div className="te-couche te-ciel" style={profondeur(3)}>
        {ETOILES.map((e, i) => (
          <span
            key={i}
            className="te-etoile"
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

      {/* 2. La ville qui tourne toute seule : bureaux, usine, drones de livraison */}
      <div className="te-couche" style={profondeur(6)}>
        <div className="te-ville">
          {TOURS.map((t, i) => (
            <span key={i} className="te-tour" style={{ width: `${t.largeur}vw`, height: `${t.hauteur}vh` }} />
          ))}
        </div>
        <span className="te-cheminee">
          <span className="te-vapeur" />
          <span className="te-vapeur" />
        </span>
        <div className="te-usine" />
        <span className="te-drone">
          <span className="te-colis" />
        </span>
        <span className="te-drone te-drone-2">
          <span className="te-colis" />
        </span>
      </div>

      {/* 3. Le tableau d'affichage de l'agence (passé devant les robots pour que la photo reste visible) */}
      <div className="te-couche te-couche-tableau" style={profondeur(10)}>
        <div className="te-tableau">
          <p className="te-titre">
            <span key={tableau.titre} className="te-volet">
              {tableau.titre}
            </span>
          </p>
          {tableau.lignes.map(([metier, qui], i) => (
            <p key={i} className={`te-ligne ${qui === "humain" ? "te-humain" : ""}`}>
              <span key={metier} className="te-volet" style={{ animationDelay: `${i * 0.18}s` }}>
                {metier}
              </span>
              <span key={qui} className="te-volet te-qui" style={{ animationDelay: `${0.1 + i * 0.18}s` }}>
                {qui}
              </span>
            </p>
          ))}
          <p className="te-conseiller">
            conseiller : IA <span className="te-sourire">☺</span>
          </p>

          {/* La preuve en photo, tenue par un trombone */}
          <figure className="te-photo">
            <Image src={usineIa} alt="" className="te-photo-image" sizes="(max-width: 767px) 30vw, 14vw" />
            <figcaption>2033 · zéro humain</figcaption>
            <svg className="te-trombone" viewBox="0 0 16 40" fill="none">
              <path
                d="M11 12 V31 a4.5 4.5 0 0 1 -9 0 V7 a3.5 3.5 0 0 1 7 0 V29 a1.5 1.5 0 0 1 -3 0 V12"
                stroke="#c9ccd2"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </figure>
        </div>
      </div>

      {/* 4. Premier plan : la chaîne de montage, les robots et le banc des humains */}
      <div className="te-couche" style={profondeur(16)}>
        <div className="te-sol" />

        <div className="te-banc">
          {PASSANTS.map((p, i) => (
            <span key={i} className="te-assis" style={{ left: p.left, animationDelay: `${-i * 1.3}s` }}>
              {p.bulle && <span className="te-bulle">?</span>}
            </span>
          ))}
        </div>

        <div className="te-chaine">
          {CARTONS.map((c) => (
            <span key={c} className="te-carton" style={{ animationDelay: `${-c * 1.5}s` }} />
          ))}
        </div>
        <Bras className="te-bras-1" />
        <Bras className="te-bras-2" />
      </div>

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="te-vignette absolute inset-0" />
    </div>
  );
}

// Bras robotisé de la chaîne : socle, bras, avant-bras et pince
function Bras({ className }: { className: string }) {
  return (
    <div className={`te-bras ${className}`}>
      <span className="te-socle" />
      <span className="te-segment">
        <span className="te-avant-bras">
          <span className="te-pince" />
        </span>
      </span>
    </div>
  );
}

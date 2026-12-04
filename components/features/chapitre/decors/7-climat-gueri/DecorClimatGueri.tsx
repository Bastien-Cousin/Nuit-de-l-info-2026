"use client";

import { useRef, type CSSProperties } from "react";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "../fiche-note.css";
import "./decor-climat-gueri.css";

// Décor du chapitre 7 : la même France que le chapitre 6, qui guérit.
// Au fond les montagnes et leurs glaciers, puis la mer et les serveurs des IA, la ville et ses collines,
// et dans le ciel le réseau des IA, qui réfléchit au-dessus de tout ça.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. encore l'été 2037 : ciel brûlé, terre craquelée, arbre nu, la pharmacie affiche 50° ;
//   1. le réseau des IA s'allume et se tourne vers ses propres serveurs : ce sont eux, le problème ;
//   2. les IA se réparent : serveurs refroidis par la mer, panneaux solaires, éoliennes, plus de chaleur ;
//   3. les forêts repoussent, les tours à CO₂ aspirent le ciel et rendent des pierres, l'herbe revient ;
//   4. 2046 : glaciers revenus, ciel clair, hirondelles, l'arbre a toutes ses feuilles, 24° à la pharmacie.

const TEMPERATURES = ["50°", "50°", "38°", "29°", "24°"];

// Une fiche scotchée par étape, qui résume ce que dit la réplique
const FICHES = [
  ["Été 2037", "record : 50 °C", "le pire… et le dernier"],
  ["Diagnostic des IA · 2038", "cause n° 1 : nos serveurs", "solution : nous réparer"],
  ["Serveurs 2038", "refroidis par la mer ✓", "soleil + vent ✓", "chaleur rejetée : 0"],
  ["Plan climat des IA", "forêts replantées ✓", "CO₂ → pierre ✓"],
  ["Bilan 2046", "banquise ✓", "glaciers ✓", "hirondelles ✓"],
];

// Le réseau des IA dans le ciel : des nœuds reliés (coordonnées en % de la zone du réseau)
const NOEUDS: [number, number][] = [
  [4, 60], [16, 22], [27, 70], [38, 34], [49, 8], [55, 62], [66, 28], [78, 74], [86, 18], [96, 52],
];
const LIENS: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [5, 7], [6, 8], [7, 9], [8, 9], [6, 7],
];

// Montagnes du fond (sommets en % de la chaîne) et leurs glaciers
const SOMMETS: [number, number][] = [
  [8, 46], [22, 18], [34, 40], [47, 8], [61, 36], [74, 14], [88, 44],
];

const TOITS = Array.from({ length: 9 }, (_, i) => {
  const r = alea(2100 + i);
  return { largeur: 3.6 + r() * 3.4, hauteur: 6 + r() * 7, fenetres: 1 + Math.floor(r() * 3) };
});

// Arbres des collines, qui poussent un par un
const ARBRES = Array.from({ length: 16 }, (_, i) => {
  const r = alea(2200 + i);
  return { x: 3 + (i / 16) * 92 + r() * 3, taille: 0.7 + r() * 0.6, delai: r() * 1.4, teinte: r() };
});

// Feuilles de l'arbre du premier plan (celui qui les avait perdues au chapitre 6)
const FEUILLES = Array.from({ length: 26 }, (_, i) => {
  const r = alea(2300 + i);
  const angle = r() * Math.PI;
  const rayon = 0.35 + r() * 0.65;
  return { x: 50 + Math.cos(angle) * rayon * 48, y: 44 - Math.sin(angle) * rayon * 40, delai: r() * 1.6, premiere: i < 11 };
});

// Particules de CO₂ aspirées par les tours
const CO2 = Array.from({ length: 14 }, (_, i) => {
  const r = alea(2400 + i);
  return { depart: (r() * 2 - 1) * 9, hauteur: -2 - r() * 9, delai: -r() * 4 };
});

const HIRONDELLES = [
  { top: 14, delai: 0, taille: 1 },
  { top: 18, delai: -0.6, taille: 0.8 },
  { top: 11, delai: -1.3, taille: 0.9 },
  { top: 21, delai: -2.4, taille: 0.7 },
  { top: 16, delai: -3.1, taille: 0.85 },
];

const FLEURS = Array.from({ length: 22 }, (_, i) => {
  const r = alea(2500 + i);
  return { x: r() * 100, y: r() * 60, couleur: ["#f2d34f", "#f08aa8", "#ffffff", "#b18cf2"][i % 4], delai: r() * 1.2 };
});

export default function DecorClimatGueri({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      data-diagnostic={etape === 1}
      data-energie={etape >= 2}
      data-foret={etape >= 3}
      data-gueri={etape >= 4}
      className="rv-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le ciel, de la fournaise de 2037 au matin clair de 2046, et le réseau des IA */}
      <div className="rv-couche rv-ciel" style={profondeur(3)}>
        <div className="rv-ciel-clair" />
        <div className="rv-ciel-matin" />
        <div className="rv-soleil" />
        <span className="rv-nuage" style={{ left: "38%", top: "9%" }} />
        <span className="rv-nuage" style={{ left: "62%", top: "17%", animationDelay: "-25s" }} />

        <svg className="rv-reseau" viewBox="0 0 100 100" preserveAspectRatio="none">
          {LIENS.map(([a, b], i) => (
            <line
              key={i}
              className="rv-lien"
              x1={NOEUDS[a][0]}
              y1={NOEUDS[a][1]}
              x2={NOEUDS[b][0]}
              y2={NOEUDS[b][1]}
              style={{ animationDelay: `${-i * 0.37}s` }}
            />
          ))}
          {/* Les liens qui descendent vers les serveurs : le diagnostic */}
          <line className="rv-lien rv-sonde" x1={55} y1={62} x2={40} y2={190} />
          <line className="rv-lien rv-sonde" x1={78} y1={74} x2={63} y2={190} />
        </svg>
        {NOEUDS.map(([x, y], i) => (
          <span
            key={i}
            className="rv-noeud"
            style={{ left: `calc(36% + ${x * 0.34}%)`, top: `calc(4% + ${y * 0.22}%)`, animationDelay: `${-i * 0.5}s` }}
          />
        ))}
        <div className="rv-hirondelles">
          {HIRONDELLES.map((h, i) => (
            <span
              key={i}
              className="rv-hirondelle"
              style={{ top: `${h.top}vh`, animationDelay: `${h.delai}s`, "--t": h.taille } as CSSProperties}
            />
          ))}
        </div>
        <div className="rv-brume" />
      </div>

      {/* 2. Les montagnes et leurs glaciers, qui reviennent */}
      <div className="rv-couche" style={profondeur(5)}>
        <svg className="rv-montagnes" viewBox="0 0 100 50" preserveAspectRatio="none">
          <path
            className="rv-roche"
            d={`M0 50 L0 40 ${SOMMETS.map(([x, y]) => `L${x} ${y}`).join(" ")} L100 38 L100 50 Z`}
          />
          {SOMMETS.map(([x, y], i) => (
            <path
              key={i}
              className="rv-glacier"
              d={`M${x} ${y} L${x + 5.2} ${y + 12} L${x + 2.6} ${y + 10} L${x + 0.6} ${y + 13} L${x - 2} ${y + 10.5} L${x - 5} ${y + 12} Z`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            />
          ))}
        </svg>
      </div>

      {/* 3. La mer, les serveurs des IA au bord de l'eau, et les éoliennes au large */}
      <div className="rv-couche" style={profondeur(8)}>
        <div className="rv-mer" />

        {[46.5, 54.5].map((x, i) => (
          <div key={i} className="rv-serveur" style={{ left: `calc(30px + ${x}vw)` }}>
            <span className="rv-solaire" />
            <span className="rv-leds" />
            <span className="rv-panache" style={{ left: "20%", animationDelay: `${-i * 0.9}s` }} />
            <span className="rv-panache" style={{ left: "62%", animationDelay: `${-i * 0.9 - 1.5}s` }} />
            <span className="rv-alerte">!</span>
            <span className="rv-tuyau" />
          </div>
        ))}

        {[63, 67.5, 59.5].map((x, i) => (
          <div
            key={i}
            className="rv-eolienne"
            style={{ left: `calc(30px + ${x}vw)`, height: `${11 - i * 2}vh`, transitionDelay: `${0.3 + i * 0.25}s` }}
          >
            <span className="rv-rotor" style={{ animationDelay: `${-i * 0.7}s` }} />
          </div>
        ))}
      </div>

      {/* 4. La ville, la pharmacie qui affiche la température, les collines et les tours à CO₂ */}
      <div className="rv-couche" style={profondeur(11)}>
        <div className="rv-ville">
          {TOITS.map((t, i) => (
            <span key={i} className="rv-toit" style={{ width: `${t.largeur}vw`, height: `${t.hauteur}vh` }}>
              {Array.from({ length: t.fenetres }, (_, j) => (
                <span key={j} className="rv-fenetre" style={{ left: `${18 + j * 28}%` }} />
              ))}
            </span>
          ))}
        </div>

        <div className="rv-pharmacie">
          <span className="rv-croix" />
          {/* key : l'affichage se rallume à chaque changement de température */}
          <span key={TEMPERATURES[etape]} className="rv-degres">
            {TEMPERATURES[etape]}
          </span>
        </div>

        <div className="rv-colline">
          {ARBRES.map((a, i) => (
            <span
              key={i}
              className="rv-arbre"
              style={
                {
                  left: `${a.x}%`,
                  "--taille": a.taille,
                  "--teinte": `${Math.round(a.teinte * 30)}deg`,
                  transitionDelay: `${a.delai}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="rv-capteur">
          <span className="rv-helice" />
          {CO2.map((c, i) => (
            <span
              key={i}
              className="rv-co2"
              style={
                { "--dx": `${c.depart}vw`, "--dy": `${c.hauteur}vh`, animationDelay: `${c.delai}s` } as CSSProperties
              }
            />
          ))}
          <span className="rv-pierres" />
        </div>
      </div>

      {/* 5. Premier plan : le sol qui reverdit, les fleurs, l'arbre qui retrouve ses feuilles, les fiches */}
      <div className="rv-couche" style={profondeur(16)}>
        <div className="rv-sol">
          <div className="rv-herbe" />
          {FLEURS.map((f, i) => (
            <span
              key={i}
              className="rv-fleur"
              style={{ left: `${f.x}%`, top: `${f.y}%`, background: f.couleur, transitionDelay: `${f.delai}s` }}
            />
          ))}
        </div>

        <div className="rv-arbre-seul">
          <span className="rv-tronc" />
          {FEUILLES.map((f, i) => (
            <span
              key={i}
              className={f.premiere ? "rv-feuille rv-feuille-tot" : "rv-feuille"}
              style={{ left: `${f.x}%`, top: `${f.y}%`, transitionDelay: `${f.delai}s` }}
            />
          ))}
        </div>

        {FICHES.map((lignes, n) => (
          <div key={n} className={`fiche rv-fiche ${etape === n ? "rv-actif" : ""}`}>
            {lignes.map((l, i) => (
              <p key={l} className={i === 0 ? "fiche-titre" : ""}>
                {l}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Air qui ondule sous la chaleur, tant qu'il fait chaud */}
      <div className="rv-chaleur" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="rv-vignette absolute inset-0" />
    </div>
  );
}

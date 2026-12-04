"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { alea, profondeur, useParallaxe } from "../chapitre/decors/decor-utils";
import { ETAPES, ETAPE_CENSURE } from "@/lib/train";
import "./decor-train.css";

// Décor du chapitre train : la Manche vue en coupe, de Coquelles (France) à Folkestone (Angleterre).
// En haut le ciel brûlant de 2046, puis la mer, puis la craie où passe le tunnel.
// Une « caméra » zoome sur les moments importants et la navette avance au fil des répliques :
//   0. zoom sur le quai de Coquelles : la voiture monte dans le wagon ;
//   1. les portes se ferment, la navette descend vers le tunnel ;
//   2–6. dans le tunnel (mode sombre) : plus de réseau, l'œil de MiaouGTP ne trouve plus le train, remous ;
//   7. arrêt au milieu du tunnel : pause en famille ;
//   8. sortie à Folkestone : le réseau revient, MiaouGTP repère le train ;
//   9–10. contrôle britannique, entrée refusée ;
//   11–12. retour à Coquelles.
// Toutes les positions sont en % du décor (≈ vw / vh).

type Point = [number, number];
type Segment = { to: Point } | { c1: Point; c2: Point; to: Point };

// Voie de la navette : quai de Coquelles, descente, tunnel, remontée, quai de Folkestone
const DEPART: Point = [2, 29.8];
const VOIE: Segment[] = [
  { to: [15, 29.8] },
  { c1: [21, 29.8], c2: [23, 53.5], to: [30, 53.5] },
  { to: [54, 53.5] },
  { c1: [61, 53.5], c2: [63, 29.8], to: [69, 29.8] },
  { to: [87, 29.8] },
];

// Le tube du tunnel, dessiné sur la même courbe (en unités du SVG 0–100)
const TUBE =
  "M15 29.8 C21 29.8 23 53.5 30 53.5 L54 53.5 C61 53.5 63 29.8 69 29.8";

// Position de la tête du train (x en %) et durée du trajet pour arriver à chaque étape
const TETE = [15, 26, 33, 36, 39, 42, 45, 47, 84, 84, 84, 15, 15];
const DUREE = [0, 3.4, 3.2, 2.4, 2.4, 2.4, 2.4, 2.2, 5.5, 1, 1, 6, 1];

// Caméra : zoom (s) et point visé (f), ramené vers l'écran au point t (par défaut 46 % / 40 %)
type Camera = { s: number; f?: Point; t?: Point };
const CAMERAS: Camera[] = [
  { s: 2, f: [9, 29], t: [46, 50] },
  { s: 1.5, f: [22, 40], t: [46, 46] },
  { s: 1 },
  { s: 1 },
  { s: 1 },
  { s: 1 },
  { s: 1 },
  { s: 1.7, f: [44, 53.5], t: [38, 44] },
  { s: 1.8, f: [78, 30], t: [50, 54] },
  { s: 2.4, f: [72, 28], t: [46, 50] },
  { s: 2.4, f: [72, 28], t: [46, 50] },
  { s: 1 },
  { s: 1 },
];

// L'œil de MiaouGTP : où il flotte, et ce qu'il regarde
const OEIL: { o: Point; cible: Point }[] = [
  { o: [26, 20], cible: [9, 29.5] },
  { o: [34, 19], cible: [24, 44] },
  { o: [46, 14], cible: [46, 33] },
  { o: [47, 14], cible: [47, 33] },
  { o: [48, 14], cible: [48, 33] },
  { o: [49, 14], cible: [49, 33] },
  { o: [50, 14], cible: [50, 33] },
  { o: [51, 14], cible: [51, 33] },
  { o: [72, 18], cible: [78, 29.5] },
  { o: [74, 14], cible: [78, 29.5] },
  { o: [74, 14], cible: [78, 29.5] },
  { o: [48, 15], cible: [9, 29.5] },
  { o: [48, 15], cible: [9, 29.5] },
];

const WAGONS = [0, 1, 2, 3];
const LONGUEUR_WAGON = 3.1; // % de la largeur
const ECART_WAGON = 3.35;

const ETOILES = Array.from({ length: 40 }, (_, i) => {
  const r = alea(4600 + i);
  return { x: r() * 100, y: r() * 24, taille: 1 + r() * 1.4, delai: -r() * 6 };
});

const POISSONS = Array.from({ length: 6 }, (_, i) => {
  const r = alea(4700 + i);
  return {
    x: 27 + r() * 6,
    y: 35.5 + r() * 8,
    duree: 22 + r() * 18,
    delai: -r() * 30,
    taille: 0.6 + r() * 0.5,
  };
});

const BULLES = Array.from({ length: 12 }, (_, i) => {
  const r = alea(4800 + i);
  return { x: 27 + r() * 27, duree: 4 + r() * 4, delai: -r() * 8 };
});

const PASSAGES = [33, 37, 41, 45, 49];

// --- Géométrie de la voie (pour faire rouler les wagons dessus) ---

function bezier(p0: Point, c1: Point, c2: Point, p1: Point, t: number): Point {
  const u = 1 - t;
  return [
    u * u * u * p0[0] +
      3 * u * u * t * c1[0] +
      3 * u * t * t * c2[0] +
      t * t * t * p1[0],
    u * u * u * p0[1] +
      3 * u * u * t * c1[1] +
      3 * u * t * t * c2[1] +
      t * t * t * p1[1],
  ];
}

// Chemin en pixels (offset-path ne comprend pas les %) et points pour mesurer les distances
function construireVoie(w: number, h: number) {
  const px = ([x, y]: Point) =>
    `${((x * w) / 100).toFixed(1)} ${((y * h) / 100).toFixed(1)}`;
  let d = `M ${px(DEPART)}`;
  const points: Point[] = [DEPART];
  let courant = DEPART;
  for (const s of VOIE) {
    if ("c1" in s) {
      d += ` C ${px(s.c1)} ${px(s.c2)} ${px(s.to)}`;
      for (let k = 1; k <= 40; k++)
        points.push(bezier(courant, s.c1, s.c2, s.to, k / 40));
    } else {
      d += ` L ${px(s.to)}`;
      points.push(s.to);
    }
    courant = s.to;
  }

  // Distance parcourue (en px) à chaque point
  const cumul = [0];
  for (let i = 1; i < points.length; i++) {
    const dx = ((points[i][0] - points[i - 1][0]) * w) / 100;
    const dy = ((points[i][1] - points[i - 1][1]) * h) / 100;
    cumul.push(cumul[i - 1] + Math.hypot(dx, dy));
  }

  // Distance à laquelle la voie atteint l'abscisse x (la voie va toujours vers la droite)
  const distanceA = (x: number) => {
    const i = points.findIndex((p) => p[0] >= x);
    if (i <= 0) return 0;
    const k = (x - points[i - 1][0]) / (points[i][0] - points[i - 1][0] || 1);
    return cumul[i - 1] + k * (cumul[i] - cumul[i - 1]);
  };

  return { d, distanceA };
}

function transformCamera({ s, f, t = [46, 40] }: Camera) {
  if (!f || s === 1) return "none";
  // Décalage pour amener f au point t, sans jamais laisser voir le bord du décor
  const borne = (v: number) => Math.min(0, Math.max(100 - 100 * s, v));
  return `translate(${borne(t[0] - s * f[0])}%, ${borne(t[1] - s * f[1])}%) scale(${s})`;
}

export default function DecorTrain({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  const coupe = useRef<HTMLDivElement>(null);
  const [taille, setTaille] = useState<{ w: number; h: number } | null>(null);
  useParallaxe(racine);

  // La voie est en pixels : on mesure le décor (et on remesure s'il change de taille)
  useEffect(() => {
    const el = coupe.current;
    if (!el) return;
    const obs = new ResizeObserver(([e]) =>
      setTaille({ w: e.contentRect.width, h: e.contentRect.height }),
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const e = ETAPES[etape];
  const voie = taille && construireVoie(taille.w, taille.h);
  const tete = voie ? voie.distanceA(TETE[etape]) : 0;
  const ecart = taille ? (ECART_WAGON * taille.w) / 100 : 0;

  // Faisceau de l'œil : de l'œil vers sa cible
  const oeil = OEIL[etape];
  let faisceau: CSSProperties = {};
  if (taille) {
    const dx = ((oeil.cible[0] - oeil.o[0]) * taille.w) / 100;
    const dy = ((oeil.cible[1] - oeil.o[1]) * taille.h) / 100;
    faisceau = {
      height: Math.hypot(dx, dy),
      rotate: `${(Math.atan2(-dx, dy) * 180) / Math.PI}deg`,
    };
  }
  const regard = !e.reseau
    ? "perdu"
    : etape >= ETAPE_CENSURE
      ? "alerte"
      : "ecoute";

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      data-tunnel={e.tunnel}
      data-remous={e.remous ?? 0}
      data-quai={etape === 0}
      data-refus={etape === 10}
      className="trn-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="trn-camera"
        style={{ transform: transformCamera(CAMERAS[etape]) }}
      >
        {/* 1. Le ciel brûlant de 2046 (et la nuit du tunnel) */}
        <div className="trn-couche trn-ciel" style={profondeur(3)}>
          <span className="trn-soleil" />
          {ETOILES.map((s, i) => (
            <span
              key={i}
              className="trn-etoile"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.taille,
                height: s.taille,
                animationDelay: `${s.delai}s`,
              }}
            />
          ))}
          <span className="trn-nuage" style={{ left: "8%", top: "12%" }} />
          <span
            className="trn-nuage"
            style={{ left: "52%", top: "6%", animationDelay: "-30s" }}
          />
          <span
            className="trn-nuage"
            style={{ left: "80%", top: "15%", animationDelay: "-12s" }}
          />
          <span className="trn-ciel-nuit" />
        </div>

        {/* 2. La coupe : mer, falaises, craie, tunnel, quais et navette */}
        <div ref={coupe} className="trn-couche" style={profondeur(8)}>
          <svg
            className="trn-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="trn-eau"
                x1="0"
                y1="33"
                x2="0"
                y2="47"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#2f6a86" />
                <stop offset="0.5" stopColor="#174361" />
                <stop offset="1" stopColor="#0a2235" />
              </linearGradient>
              <linearGradient
                id="trn-strates"
                x1="0"
                y1="31"
                x2="0"
                y2="100"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#4d3f30" />
                <stop offset="0.03" stopColor="#5d5446" />
                <stop offset="0.2" stopColor="#6a6253" />
                <stop offset="0.2" stopColor="#5e5a4f" />
                <stop offset="0.26" stopColor="#5e5a4f" />
                <stop offset="0.26" stopColor="#3c4851" />
                <stop offset="0.4" stopColor="#34404a" />
                <stop offset="0.4" stopColor="#2b2824" />
                <stop offset="1" stopColor="#141210" />
              </linearGradient>
              {/* Le tunnel n'existe que sous terre : on le coupe au niveau du sol */}
              <clipPath id="trn-sous-sol">
                <rect x="0" y="31.2" width="100" height="70" />
              </clipPath>
              <linearGradient
                id="trn-falaise"
                x1="0"
                y1="31"
                x2="0"
                y2="46"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#e4ddca" />
                <stop offset="1" stopColor="#8f8877" />
              </linearGradient>
            </defs>

            {/* La mer */}
            <rect x="0" y="33" width="100" height="14" fill="url(#trn-eau)" />

            {/* Le sol : la France à gauche, le fond de la mer, l'Angleterre à droite */}
            <path
              d="M0 31.2 L22.4 31.2 L26.2 45.6 Q30 44.6 34 45.7 T42 45.4 T50 45.8 L54.6 45.6 L58.6 31.2 L100 31.2 L100 100 L0 100 Z"
              fill="url(#trn-strates)"
            />
            {/* Falaises de craie blanche, des deux côtés */}
            <path
              d="M21.6 31.2 L22.6 31.2 L26.4 45.6 L25.2 45.6 Z"
              fill="url(#trn-falaise)"
            />
            <path
              d="M58.4 31.2 L59.4 31.2 L55.8 45.6 L54.6 45.6 Z"
              fill="url(#trn-falaise)"
            />
            {/* Herbe sur les côtes */}
            <path
              className="trn-herbe"
              d="M0 31.2 L22.2 31.2 M58.8 31.2 L100 31.2"
            />
            {/* Limites des couches de roche */}
            <path
              className="trn-limite"
              d="M26 49 Q40 48.4 55 49.2 M0 49.4 L26 49 M55 49.2 L100 49.4"
            />
            <path
              className="trn-limite"
              d="M0 58.6 Q30 57.8 60 58.8 T100 58.4"
            />

            {/* Assombrissement du monde pendant le passage dans le tunnel */}
            <rect className="trn-nuit" x="0" y="0" width="100" height="100" />

            <g clipPath="url(#trn-sous-sol)">
              {/* Galerie de service, plus fine, sous le tunnel ferroviaire, et ses rameaux de liaison */}
              <path
                className="trn-service"
                d={TUBE}
                transform="translate(0 3.6)"
              />
              {PASSAGES.map((x) => (
                <path
                  key={x}
                  className="trn-rameau"
                  d={`M${x} 54.5 L${x} 56.6`}
                />
              ))}
              {/* Le tunnel : paroi, intérieur, rangée de lampes */}
              <path className="trn-tube-paroi" d={TUBE} />
              <path className="trn-tube-interieur" d={TUBE} />
              <path
                className="trn-tube-lampes"
                d={TUBE}
                transform="translate(0 -0.9)"
              />
            </g>

            {/* Frontière au milieu de la Manche */}
            <path className="trn-frontiere" d="M42 33.4 L42 62" />
            {/* Rails sur les quais */}
            <path
              className="trn-rail"
              d="M0.6 30.65 L16 30.65 M68 30.65 L88.6 30.65"
            />
          </svg>

          {/* Surface de la mer : vagues, reflets, ferry */}
          <span className="trn-vagues" />
          <span className="trn-rayon" style={{ left: "31%" }} />
          <span
            className="trn-rayon"
            style={{ left: "40%", animationDelay: "-3s" }}
          />
          <span
            className="trn-rayon"
            style={{ left: "48%", animationDelay: "-5s" }}
          />
          <div className="trn-ferry">
            <span className="trn-ferry-cheminee" />
          </div>

          {POISSONS.map((p, i) => (
            <span
              key={i}
              className="trn-poisson"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: `${p.taille}vw`,
                animationDuration: `${p.duree}s`,
                animationDelay: `${p.delai}s`,
              }}
            />
          ))}
          {BULLES.map((b, i) => (
            <span
              key={i}
              className="trn-bulle"
              style={{
                left: `${b.x}%`,
                animationDuration: `${b.duree}s`,
                animationDelay: `${b.delai}s`,
              }}
            />
          ))}

          {/* Étiquettes de la coupe, en deux langues */}
          <span className="trn-legende" style={{ left: "2%", top: "51.6%" }}>
            Craie bleue · <i>chalk marl</i>
          </span>
          <span className="trn-legende" style={{ left: "35.5%", top: "58.6%" }}>
            −75 m
          </span>
          <span
            className="trn-legende trn-legende-frontiere"
            style={{ left: "42%", top: "46.6%" }}
          >
            FR | UK
          </span>

          {/* Quai de Coquelles */}
          <span className="trn-mat" style={{ left: "0.9%" }}>
            <span className="trn-drapeau trn-drapeau-fr" />
          </span>
          <div className="trn-gare" style={{ left: "1.4%", width: "14%" }}>
            <span className="trn-panneau">COQUELLES</span>
          </div>
          <span className="trn-quai" style={{ left: "0.6%", width: "15.6%" }} />
          <span className="trn-portail" style={{ left: "14.9%" }} />

          {/* Quai de Folkestone et contrôle britannique */}
          <span
            className="trn-portail trn-portail-uk"
            style={{ left: "66.9%" }}
          />
          <span className="trn-quai" style={{ left: "68%", width: "20.4%" }} />
          <div className="trn-gare" style={{ left: "70%", width: "17%" }}>
            <span className="trn-panneau">FOLKESTONE</span>
          </div>
          <span className="trn-mat" style={{ left: "88.6%" }}>
            <svg
              className="trn-drapeau trn-drapeau-uk"
              viewBox="0 0 60 30"
              preserveAspectRatio="none"
            >
              <path d="M0 0v30h60V0z" fill="#1f3a7a" />
              <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
              <path d="M0 0l60 30m0-30L0 30" stroke="#c8102e" strokeWidth="2" />
              <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
              <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
            </svg>
          </span>
          <div className="trn-guerite">
            <span className="trn-guerite-panneau">UK BORDER</span>
            <span className="trn-feu" />
          </div>
          <span className="trn-barriere" />
          <span className="trn-refus">
            Entry refused
            <small>Passport expired · 2026</small>
          </span>

          {/* La voiture du rescapé, qui monte dans le dernier wagon */}
          <span className="trn-voiture" />

          {/* La navette : une locomotive et trois wagons qui roulent sur la voie */}
          {voie &&
            WAGONS.map((i) => (
              <span
                key={i}
                className={
                  i === 0
                    ? "trn-wagon trn-loco"
                    : i === WAGONS.length - 1
                      ? "trn-wagon trn-dernier"
                      : "trn-wagon"
                }
                style={{
                  offsetPath: `path("${voie.d}")`,
                  offsetDistance: `${Math.max(0, tete - i * ecart)}px`,
                  width: `${LONGUEUR_WAGON}%`,
                  transitionDuration: `${DUREE[etape]}s`,
                }}
              />
            ))}

          {/* L'œil de MiaouGTP, qui écoute tout… sauf sous la mer */}
          <div
            className="trn-oeil"
            data-regard={regard}
            style={{ left: `${oeil.o[0]}%`, top: `${oeil.o[1]}%` }}
          >
            <span className="trn-faisceau" style={faisceau} />
            <span className="trn-oeil-tete">
              <span className="trn-pupille" />
            </span>
            <span className="trn-oeil-bulle">?</span>
          </div>
        </div>
      </div>

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="trn-vignette absolute inset-0" />
    </div>
  );
}

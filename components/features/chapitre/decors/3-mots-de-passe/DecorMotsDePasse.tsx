"use client";

import { useRef, type CSSProperties } from "react";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "./decor-mots-de-passe.css";

// Décor du chapitre 3 : un hall de 2046 gardé par l'IA, où plus personne ne tape de mot de passe.
// Le décor suit le récit (étape = numéro de la réplique, à partir de 0) :
//   0. réflexe de 2026 : un vieux formulaire de connexion flotte, le curseur clignote ;
//   1. le formulaire se désagrège et les cadenas du réseau s'ouvrent : plus de mots de passe ;
//   2. l'œil de l'IA reconnaît une passante (démarche, voix, geste) et le portique s'ouvre ;
//   3. le rescapé est inconnu : l'œil le fixe, tout passe au rouge, accès refusé ;
//   4. la vitrine du musée des pires mots de passe… avec le sien dedans.

// Réseau d'appareils connectés, dessiné dans un repère 1600 × 900
const NOEUDS = Array.from({ length: 16 }, (_, i) => {
  const r = alea(1200 + i);
  return { x: Math.round(60 + r() * 1480), y: Math.round(40 + r() * 560) };
});

// Chaque appareil est relié à ses deux voisins les plus proches
const LIENS: [number, number][] = [];
NOEUDS.forEach((n, i) => {
  NOEUDS.map((m, j) => ({ j, d: (n.x - m.x) ** 2 + (n.y - m.y) ** 2 }))
    .filter(({ j }) => j !== i)
    .sort((a, b) => a.d - b.d)
    .slice(0, 2)
    .forEach(({ j }) => {
      if (!LIENS.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) LIENS.push([i, j]);
    });
});

// Petits paquets de données qui circulent sur certains liens
const PAQUETS = LIENS.filter((_, i) => i % 2 === 0).map(([a, b], i) => ({
  chemin: `M${NOEUDS[a].x} ${NOEUDS[a].y} L${NOEUDS[b].x} ${NOEUDS[b].y}`,
  duree: 2.5 + (i % 4),
}));

// Appareils protégés par un cadenas (ils s'ouvrent quand les mots de passe disparaissent)
const CADENAS = [1, 4, 7, 10, 13];

// Particules de données qui montent doucement
const PARTICULES = Array.from({ length: 28 }, (_, i) => {
  const r = alea(1300 + i);
  return { x: r() * 100, taille: 1 + r() * 2, duree: 10 + r() * 14, delai: -r() * 24 };
});

const SIGNATURES = ["démarche", "voix", "geste"];

// Morceau du vieux formulaire : son ordre et son angle quand il tombe en morceaux
const morceau = (i: number, angle: number) => ({ "--i": i, "--r": `${angle}deg` }) as CSSProperties;

export default function DecorMotsDePasse({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  const panneau = (actif: boolean) => `mp-panneau ${actif ? "mp-actif" : ""}`;

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="mp-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Le fond : grille hexagonale et données qui montent */}
      <div className="mp-couche mp-fond" style={profondeur(3)}>
        {PARTICULES.map((p, i) => (
          <span
            key={i}
            className="mp-particule"
            style={{
              left: `${p.x}%`,
              width: p.taille,
              height: p.taille,
              animationDuration: `${p.duree}s`,
              animationDelay: `${p.delai}s`,
            }}
          />
        ))}
      </div>

      {/* 2. Le réseau des appareils connectés, avec leurs cadenas */}
      <div className="mp-couche" style={profondeur(6)}>
        <svg className="mp-reseau" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          {LIENS.map(([a, b], i) => (
            <line key={i} x1={NOEUDS[a].x} y1={NOEUDS[a].y} x2={NOEUDS[b].x} y2={NOEUDS[b].y} className="mp-lien" />
          ))}
          {PAQUETS.map((p, i) => (
            <circle key={i} r="3" className="mp-paquet">
              <animateMotion dur={`${p.duree}s`} repeatCount="indefinite" path={p.chemin} />
            </circle>
          ))}
          {NOEUDS.map((n, i) =>
            CADENAS.includes(i) ? (
              <g key={i} transform={`translate(${n.x} ${n.y})`} className="mp-cadenas">
                <path d="M-7 -4 V-11 A7 7 0 0 1 7 -11 V-4" className="mp-anse" />
                <rect x="-10" y="-4" width="20" height="16" rx="3" />
              </g>
            ) : (
              <circle key={i} cx={n.x} cy={n.y} r="4" className="mp-noeud" />
            ),
          )}
        </svg>
      </div>

      {/* 3. L'œil de l'IA, qui observe le hall */}
      <div className="mp-couche" style={profondeur(10)}>
        <div className="mp-oeil">
          <span className="mp-faisceau" />
          <span className="mp-anneau" />
          <span className="mp-anneau mp-anneau-2" />
          <div className="mp-iris">
            <span className="mp-pupille" />
          </div>
        </div>
      </div>

      {/* 4. Le hall : sol, portique, passants et l'écran qui raconte */}
      <div className="mp-couche" style={profondeur(16)}>
        <div className="mp-sol" />

        <div className="mp-portique">
          <span className="mp-voyant" />
          <span className="mp-barriere" />
        </div>
        <span className="mp-passant" />
        <span className="mp-passant" style={{ animationDelay: "-4s" }} />

        <div className="mp-ecran">
          {/* Étapes 0 et 1 : le formulaire de 2026, qui tombe en morceaux */}
          <div className={`${panneau(etape <= 1)} mp-formulaire`}>
            <p className="mp-morceau mp-entete" style={morceau(0, -8)}>
              Connexion · 2026
            </p>
            <p className="mp-morceau mp-champ" style={morceau(1, 6)}>
              identifiant <span>rescape2026</span>
            </p>
            <p className="mp-morceau mp-champ" style={morceau(2, -5)}>
              mot de passe{" "}
              <span>
                ••••••••<i className="mp-curseur" />
              </span>
            </p>
            <p className="mp-morceau mp-bouton" style={morceau(3, 10)}>
              Se connecter
            </p>
            <p className="mp-introuvable">
              case « mot de passe » : introuvable
              <br />
              supprimée en 2032
            </p>
          </div>

          {/* Étape 2 : l'IA reconnaît une passante */}
          <div className={`${panneau(etape === 2)} mp-reconnu`}>
            <p className="mp-entete">Identité vérifiée</p>
            <p className="mp-bonjour">Bonjour, Inès ☺</p>
            {SIGNATURES.map((s) => (
              <p key={s} className="mp-signature">
                <span>{s}</span>
                <span className="mp-onde" />
                <span>✓</span>
              </p>
            ))}
          </div>

          {/* Étape 3 : le rescapé, lui, est inconnu */}
          <div className={`${panneau(etape === 3)} mp-refuse`}>
            <p className="mp-entete">Identité inconnue</p>
            <p className="mp-refus">ACCÈS REFUSÉ</p>
            <p>dernière trace : 2026</p>
            <p>démarche ✗ · voix ✗ · geste ✗</p>
          </div>

          {/* Étape 4 : le musée des pires mots de passe */}
          <div className={`${panneau(etape === 4)} mp-vitrine`}>
            <p className="mp-musee">Musée des pires mots de passe</p>
            <ul>
              <li>
                123456 <span>record mondial</span>
              </li>
              <li className="mp-sien">
                azerty123 <span>don du rescapé</span>
              </li>
              <li>
                motdepasse <span>grand classique</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ambiance rouge quand l'accès est refusé */}
      <div className="mp-teinte" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="mp-vignette absolute inset-0" />
    </div>
  );
}

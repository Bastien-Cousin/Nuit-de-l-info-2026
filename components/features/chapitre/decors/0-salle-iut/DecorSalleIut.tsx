"use client";

import Image from "next/image";
import { useRef } from "react";
import logoNuitInfo from "@/public/illustrations/nuitinfo.webp";
import superSynave from "@/public/illustrations/supersynave.webp";
import { alea, profondeur, useParallaxe } from "../decor-utils";
import "./decor-salle-iut.css";

// Décor du chapitre 0 : une salle de l'IUT pendant la Nuit de l'Info 2026, à 3 h du matin.
// L'écran du projecteur raconte ce qui se passe (étape = numéro de la réplique, à partir de 0) :
//   0. 3 h du matin, plus d'idée : l'écran affiche le logo de la Nuit de l'Info, un coéquipier dort sur la table ;
//   1. on demande l'affiche à l'IA de M. Rozot : elle se génère à l'écran (encore floue) ;
//   2. une autre IA pirate le serveur : tout passe au rouge et l'écran tremble (l'affiche reste floue) ;
//   3. son message s'affiche : l'affiche apparaît enfin nette… et verrouillée ;
//   4. une lumière blanche envahit la salle et les aiguilles de l'horloge s'affolent.

const ETOILES = Array.from({ length: 26 }, (_, i) => {
  const r = alea(700 + i);
  return { x: r() * 100, y: r() * 90, taille: 1 + r() * 1.3, duree: 2.5 + r() * 5, delai: -r() * 8 };
});

const LEDS = Array.from({ length: 12 }, (_, i) => {
  const r = alea(800 + i);
  return { x: 18 + Math.floor(r() * 3) * 28, y: 5 + i * 7.8, delai: -r() * 2 };
});

export default function DecorSalleIut({ etape }: { etape: number }) {
  const racine = useRef<HTMLDivElement>(null);
  useParallaxe(racine);

  const panneau = (i: number) => `si-panneau ${etape === i ? "si-actif" : ""}`;

  return (
    <div
      ref={racine}
      aria-hidden="true"
      data-etape={etape}
      className="si-decor pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. La salle : mur, fenêtre sur la nuit, horloge, sol */}
      <div className="si-couche" style={profondeur(6)}>
        <div className="si-mur" />
        <div className="si-fenetre">
          {ETOILES.map((e, i) => (
            <span
              key={i}
              className="si-etoile"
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
          <div className="si-lune" />
        </div>
        <div className="si-horloge">
          <span className="si-aiguille si-heures" />
          <span className="si-aiguille si-minutes" />
          <span className="si-aiguille si-secondes" />
        </div>
        <div className="si-sol" />
      </div>

      {/* 2. L'écran du projecteur, qui montre ce qui se passe */}
      <div className="si-couche" style={profondeur(10)}>
        <div className="si-ecran">
          <div className={`${panneau(0)} si-veille`}>
            <Image src={logoNuitInfo} alt="" preload className="si-logo" sizes="(max-width: 767px) 30vw, 14vw" />
            <span className="si-attente">03:00 · en attente d&apos;une idée </span>
          </div>

          <div className={panneau(1)}>
            <p className="si-entete">IA-Rozot · serveur IUT</p>
            <p>&gt; génère une affiche :</p>
            <p>&gt; M. Synave en super-héros</p>
            <p>&gt; de la Nuit de l&apos;Info</p>
            <div className="si-progression">
              <span />
            </div>
            <Affiche />
          </div>

          <div className={`${panneau(2)} si-alerte`}>
            <p className="si-entete">IA-Rozot · serveur IUT</p>
            <p>⚠ INTRUSION DÉTECTÉE</p>
            <p>⚠ IA-ROZOT PIRATÉE</p>
            <p>&gt; contrôle : ??????</p>
            <Affiche />
          </div>

          <div className={`${panneau(3)} si-message`}>
            <p>« Ce chef-d&apos;œuvre reste avec moi. »</p>
            <p>« Toi, tu pars. »</p>
            <div className="relative">
              <Affiche />
              <span className="si-tampon">VERROUILLÉ</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Le serveur de l'IUT et les tables de l'équipe */}
      <div className="si-couche" style={profondeur(16)}>
        <div className="si-serveur">
          <span className="si-etiquette">SERVEUR IUT</span>
          {LEDS.map((l, i) => (
            <span key={i} className="si-led" style={{ left: `${l.x}%`, top: `${l.y}%`, animationDelay: `${l.delai}s` }} />
          ))}
        </div>

        <div className="si-table">
          <div className="si-dormeur" style={{ left: "2%" }}>
            <span className="si-dormeur-tete" />
            <span className="si-dormeur-bras" />
            <span className="si-z">z</span>
            <span className="si-z">z</span>
            <span className="si-z">Z</span>
          </div>
          <Portable left="18%" />
          <div className="si-pizza" style={{ left: "36%" }} />
          <div className="si-canette" style={{ left: "52%" }} />
          <div className="si-canette" style={{ left: "55%" }} />
          <Portable left="61%" />
          <div className="si-tasse" style={{ left: "86%" }}>
            <span className="si-vapeur" />
            <span className="si-vapeur" />
          </div>
        </div>
      </div>

      {/* Ambiance : lueur rouge du piratage, puis lumière blanche du départ */}
      <div className="si-teinte" />
      <div className="si-flash" />

      {/* Vignette : assombrit les bords et le bas pour garder le texte lisible */}
      <div className="si-vignette absolute inset-0" />
    </div>
  );
}

// L'affiche générée par l'IA : la vraie photo de Super Synave (floue tant qu'elle n'est pas finie)
function Affiche() {
  return (
    <div className="si-affiche">
      <Image src={superSynave} alt="" fill className="si-affiche-photo" sizes="(max-width: 767px) 30vw, 12vw" />
      <span className="si-legende">SUPER SYNAVE</span>
    </div>
  );
}

function Portable({ left }: { left: string }) {
  return (
    <div className="si-portable" style={{ left }}>
      <span className="si-portable-ecran" />
      <span className="si-portable-clavier" />
    </div>
  );
}

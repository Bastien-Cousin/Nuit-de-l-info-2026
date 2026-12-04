"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ETAPES, ETAPE_CENSURE, SECRETS, TRAIN, UI, type Langue } from "@/lib/train";
import poutine from "@/public/illustrations/poutine.webp";
import trump from "@/public/illustrations/trump.webp";
import Dialogue from "../chapitre/Dialogue";
import DecorTrain from "./DecorTrain";
import PanneauGare from "./PanneauGare";
import "../chapitre/decors/fiche-note.css";
import "./scene-train.css";

type SceneTrainProps = {
  suite: { href: string; label: string };
};

// Comme les autres chapitres : on repart du début à chaque arrivée par un lien,
// mais on reprend où on en était avec les boutons Précédent/Suivant du navigateur.
export default function SceneTrain(props: SceneTrainProps) {
  const { bfcacheId } = useRouter();
  return <Scene key={bfcacheId} {...props} />;
}

const REPLIQUES = ETAPES.map((e) => e.texte);
const SOUS_TITRES = ETAPES.map((e) => e.sousTitre);
const ETAPE_JEU = ETAPES.findIndex((e) => e.evenement === "pause");
// Le carnet secret s'ouvre quand le rescapé commence à chuchoter.
// Il s'efface pendant le jeu et pendant le contrôle britannique (place au décor).
const ETAPE_CARNET = 3;
const SANS_CARNET = new Set([ETAPE_JEU, ...ETAPES.flatMap((e, i) => (e.langue === "en" ? [i] : []))]);

// Les photos scotchées à côté du carnet, à la réplique où l'on parle de chacun (repérée par son secret)
const etapeDuSecret = (secret: number) => ETAPES.findIndex((e) => e.secrets?.includes(secret));
const PHOTOS = [
  { etape: etapeDuSecret(0), image: poutine, legende: "Poutine, en pleine recharge" },
  { etape: etapeDuSecret(1), image: trump, legende: "Trump, avant de passer la main" },
];

function Scene({ suite }: SceneTrainProps) {
  const [etape, setEtape] = useState(0);
  const e = ETAPES[etape];
  const langue = e.langue;
  const autre: Langue = langue === "fr" ? "en" : "fr";

  // Toute la page suit la traversée : mode sombre dans le tunnel, langue, tremblements
  useEffect(() => {
    const html = document.documentElement;
    if (e.tunnel) html.dataset.theme = "dark";
    else delete html.dataset.theme;
    html.dataset.remous = String(e.remous ?? 0);
    html.lang = langue;
  }, [e.tunnel, e.remous, langue]);

  // En quittant le chapitre, on rend la page dans son état normal
  useEffect(
    () => () => {
      const html = document.documentElement;
      delete html.dataset.theme;
      delete html.dataset.remous;
      html.lang = "fr";
    },
    [],
  );

  return (
    <>
      {/* En-tête du chapitre, traduit au contrôle britannique (sur mobile, sous le panneau de gare) */}
      <div className="relative z-10 px-[max(5vw,20px)] pt-[clamp(20px,4vh,44px)] max-md:pt-[150px]">
        <Link
          href="/"
          className="font-titre text-xs tracking-[0.2em] text-foreground/50 uppercase transition-colors hover:text-foreground"
        >
          {UI.menu[langue]}
        </Link>
        <p className="mt-5 flex items-center gap-3 text-xs tracking-[0.28em] text-accent uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {UI.chapitre[langue]} · {TRAIN.annee} · {TRAIN.lieu[langue]}
        </p>
        <h1 className="mt-2 max-w-[min(22ch,40vw)] font-titre text-[clamp(28px,3.2vw,52px)] leading-tight text-foreground uppercase [text-shadow:0_0_28px_var(--halo)] max-md:max-w-none">
          {TRAIN.titre[langue]}
        </h1>
      </div>

      <DecorTrain etape={etape} />

      {/* Panneau d'affichage façon gare : état de la traversée et annonce de l'événement en cours */}
      <PanneauGare etape={etape} />

      {/* Le carnet de ce qu'il n'a pas le droit de dire, censuré quand le réseau revient */}
      {etape >= ETAPE_CARNET && !SANS_CARNET.has(etape) && (
        <Carnet etape={etape} langue={langue} censure={etape >= ETAPE_CENSURE} />
      )}

      {/* La photo de celui dont on parle, scotchée à côté du carnet */}
      {PHOTOS.map(
        (p) =>
          p.etape === etape && (
            <figure key={p.legende} className="trn-photo" aria-hidden="true">
              <Image src={p.image} alt="" className="trn-photo-image" sizes="(max-width: 767px) 40vw, 18vw" />
              <figcaption className="trn-photo-legende">{p.legende}</figcaption>
            </figure>
          ),
      )}

      {/* Pause en famille : le mini-jeu */}
      {etape === ETAPE_JEU && (
        <section className="trn-jeu" aria-labelledby="trn-jeu-titre" lang={langue}>
          <p className="trn-jeu-entete">
            <span aria-hidden="true">🎲</span> {UI.jeuTitre[langue]}
            <span lang={autre} className="trn-jeu-traduction">
              {UI.jeuTitre[autre]}
            </span>
          </p>
          <h2 id="trn-jeu-titre" className="trn-jeu-titre">
            ???
          </h2>
          <p className="trn-jeu-texte">{UI.jeuTexte[langue]}</p>
          {/* TODO : brancher le mini-jeu ici (le bouton ne fait rien pour l'instant) */}
          <button type="button" className="trn-jeu-bouton">
            ▶ {UI.jeuBouton[langue]}
          </button>
        </section>
      )}

      {/* Boîte de dialogue, au-dessus du footer */}
      <div className="absolute right-[max(5vw,20px)] bottom-[calc(48px+3vh)] left-[max(5vw,20px)] z-20 md:right-auto md:w-[min(62vw,960px)]">
        <Dialogue
          repliques={REPLIQUES}
          sousTitres={SOUS_TITRES}
          emotion="choque"
          suite={suite}
          onEtape={setEtape}
          langue={langue}
        />
      </div>
    </>
  );
}

function Carnet({ etape, langue, censure }: { etape: number; langue: Langue; censure: boolean }) {
  const secrets = ETAPES.slice(0, etape + 1).flatMap((x) => x.secrets ?? []);
  const lignes = [UI.carnetTitre[langue], ...secrets.map((i) => SECRETS[i][langue])];

  return (
    <aside className="fiche trn-carnet" data-censure={censure} lang={langue}>
      <p className="trn-chuchotement" aria-hidden={censure}>
        {UI.chuchotement[langue]}
      </p>
      <ul>
        {lignes.map((ligne, i) => (
          <li
            key={i}
            className={i === 0 ? "fiche-titre trn-ligne" : "trn-ligne"}
            style={{ "--i": i } as CSSProperties}
            aria-hidden={censure}
          >
            <span className="trn-encre">
              {i > 0 && "– "}
              {ligne}
            </span>
          </li>
        ))}
      </ul>
      {censure && (
        <p className="trn-tampon" style={{ "--i": lignes.length } as CSSProperties}>
          {UI.tampon[langue]}
        </p>
      )}
    </aside>
  );
}


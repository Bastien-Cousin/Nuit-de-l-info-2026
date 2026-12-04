"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Emotion } from "@/lib/chapitres";
import { FACTEUR_VITESSE, useOptions } from "@/lib/options";
import type { Langue } from "@/lib/train";

type DialogueProps = {
  repliques: string[];
  emotion: Emotion;
  // Où aller après la dernière réplique (chapitre suivant ou menu)
  suite: { href: string; label: string };
  // Prévenu à chaque changement de réplique (pour faire évoluer le décor)
  onEtape?: (index: number) => void;
  // Langue de l'interface (le chapitre train passe en anglais au contrôle britannique)
  langue?: Langue;
  // Traduction affichée sous certaines répliques
  sousTitres?: (string | undefined)[];
  // Texte centré (chapitre du bilan)
  centree?: boolean;
};

// Textes de la boîte de dialogue dans les deux langues
const TEXTES = {
  fr: {
    recit: "Récit du rescapé",
    nom: "Le rescapé",
    tout: "Afficher toute la réplique",
    suivante: "Réplique suivante",
    precedent: "Précédent",
    suivant: "Suivant",
    rejouer: "Rejouer",
    position: (i: number, n: number) => `Réplique ${i} sur ${n}`,
  },
  en: {
    recit: "The survivor's story",
    nom: "The survivor",
    tout: "Show the whole line",
    suivante: "Next line",
    precedent: "Previous",
    suivant: "Next",
    rejouer: "Replay",
    position: (i: number, n: number) => `Line ${i} of ${n}`,
  },
};

// Vitesse de frappe selon l'émotion du rescapé (en ms par lettre)
const VITESSE: Record<Emotion, number> = {
  calme: 34,
  effraye: 18,
  amuse: 24,
  surpris: 28,
  choque: 30,
  impressionne: 32,
  soulage: 30,
};

// Coins façon viseur, comme sur les boutons du menu
const COINS = [
  "top-0 left-0 border-t-2 border-l-2",
  "top-0 right-0 border-t-2 border-r-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

const BOUTON =
  "font-titre text-sm tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-200 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline disabled:pointer-events-none disabled:opacity-25";

// Boîte de dialogue du rescapé : le texte s'écrit lettre par lettre, comme sur une machine à écrire.
// Clavier : → / Entrée / Espace pour avancer, ← pour revenir.
export default function Dialogue({
  repliques,
  emotion,
  suite,
  onEtape,
  langue = "fr",
  sousTitres,
  centree = false,
}: DialogueProps) {
  const t = TEXTES[langue];
  // Vitesse d'écriture choisie dans la page Options
  const facteur = FACTEUR_VITESSE[useOptions().vitesse];
  const [index, setIndex] = useState(0);
  const [tape, setTape] = useState(0);

  const replique = repliques[index];
  const enCours = tape < replique.length;
  const derniere = index === repliques.length - 1;

  // Machine à écrire : une lettre après l'autre, avec une petite pause sur la ponctuation
  useEffect(() => {
    if (!enCours) return;
    // D'un coup si l'appareil demande moins d'animations, ou si la vitesse choisie est « instantanée »
    const dUnCoup = facteur === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lettre = replique[tape];
    const pause = ".…!?".includes(lettre) ? 9 : ",:;".includes(lettre) ? 5 : 1;
    const id = window.setTimeout(
      () => setTape(dUnCoup ? replique.length : tape + 1),
      dUnCoup ? 0 : VITESSE[emotion] * pause * facteur,
    );
    return () => window.clearTimeout(id);
  }, [enCours, replique, tape, emotion, facteur]);

  const aller = (i: number) => {
    setIndex(i);
    setTape(0);
    onEtape?.(i);
  };

  // Avancer : d'abord finir la phrase en cours, puis passer à la suivante
  const avancer = () => {
    if (enCours) setTape(replique.length);
    else if (!derniere) aller(index + 1);
  };

  const reculer = () => {
    if (index > 0) aller(index - 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement | null;
      if (cible?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        reculer();
      } else if (e.key === "ArrowRight" || ((e.key === "Enter" || e.key === " ") && !cible?.closest("button, a"))) {
        e.preventDefault();
        avancer();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section
      aria-label={t.recit}
      className="relative border border-foreground/15 bg-black/70 px-[clamp(20px,2.4vw,40px)] pt-8 pb-5 backdrop-blur-sm"
    >
      {COINS.map((coin) => (
        <span key={coin} aria-hidden="true" className={`absolute -m-px h-3.5 w-3.5 border-accent ${coin}`} />
      ))}

      {/* Étiquette avec le nom de celui qui parle */}
      <p className="absolute -top-3 left-[clamp(20px,2.4vw,40px)] border border-foreground/15 bg-background px-3 py-0.5 font-titre text-xs tracking-[0.2em] text-accent uppercase">
        {t.nom}
      </p>

      {/* Texte : cliquer dessus fait avancer, comme dans un jeu */}
      <button
        type="button"
        onClick={avancer}
        aria-label={enCours ? t.tout : t.suivante}
        className={`block min-h-[clamp(80px,12vh,120px)] w-full cursor-pointer outline-none ${centree ? "text-center" : "text-left"}`}
      >
        <span aria-hidden="true" className="dialogue-texte font-titre text-[clamp(16px,1.35vw,21px)] leading-[1.65] text-foreground/90">
          {replique.slice(0, tape)}
          <span className={`curseur ml-0.5 inline-block h-[1.1em] w-[0.5em] translate-y-[0.2em] bg-accent/80 ${enCours ? "" : "opacity-0"}`} />
        </span>
        {/* Sous-titre (traduction), une fois la réplique écrite */}
        {sousTitres?.[index] && (
          <span
            lang={langue === "fr" ? "en" : "fr"}
            className={`dialogue-sous-titre mt-2 block text-[clamp(13px,1vw,16px)] text-foreground/55 italic transition-opacity duration-500 ${enCours ? "opacity-0" : "opacity-100"}`}
          >
            {sousTitres[index]}
          </span>
        )}
      </button>

      {/* Version complète pour les lecteurs d'écran, annoncée à chaque nouvelle réplique */}
      <p aria-live="polite" className="sr-only">
        {replique}
      </p>

      {/* Navigation : précédent, progression, suivant */}
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-foreground/10 pt-4 text-foreground/60">
        <button type="button" onClick={reculer} disabled={index === 0} className={BOUTON}>
          ‹ <span className="max-sm:sr-only">{t.precedent}</span>
        </button>

        <ol aria-label={t.position(index + 1, repliques.length)} className="flex items-center gap-1.5">
          {repliques.map((_, i) => (
            <li
              key={i}
              className={`h-1.5 transition-all duration-300 ${i === index ? "w-5 bg-accent" : i < index ? "w-1.5 bg-foreground/50" : "w-1.5 bg-foreground/15"}`}
            />
          ))}
        </ol>

        {derniere && !enCours ? (
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => aller(0)} className={BOUTON}>
              ↺ <span className="max-sm:sr-only">{t.rejouer}</span>
            </button>
            <Link href={suite.href} className={`${BOUTON} text-accent`}>
              <span className="max-sm:sr-only">{suite.label}</span> ›
            </Link>
          </div>
        ) : (
          <button type="button" onClick={avancer} className={BOUTON}>
            <span className="max-sm:sr-only">{t.suivant}</span> ›
          </button>
        )}
      </div>
    </section>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import Dialogue from "@/components/features/chapitre/Dialogue";
import { enregistrerOptions, OPTIONS_PAR_DEFAUT, useOptions, type Options, type TailleTexte, type Vitesse } from "@/lib/options";

const VITESSES: { valeur: Vitesse; label: string }[] = [
  { valeur: "lente", label: "Lente" },
  { valeur: "normale", label: "Normale" },
  { valeur: "rapide", label: "Rapide" },
  { valeur: "instantanee", label: "Instantanée" },
];

const TAILLES: { valeur: TailleTexte; label: string }[] = [
  { valeur: "normal", label: "Normale" },
  { valeur: "grand", label: "Grande" },
];

// Deux répliques pour essayer les réglages, dans la vraie boîte de dialogue du récit
const APERCU = [
  "Je m'appelle… enfin, je crois. Une nuit de 2026, je suis parti par erreur en 2046.",
  "Ce que j'ai vu là-bas, je l'ai noté dans mon carnet. Prenez le temps qu'il vous faut pour le lire.",
];

const titreSection = "mb-1 font-titre text-xl text-accent sm:text-2xl";

// L'appareil demande-t-il déjà moins d'animations ?
function sAbonnerMouvement(rappel: () => void) {
  const requete = window.matchMedia("(prefers-reduced-motion: reduce)");
  requete.addEventListener("change", rappel);
  return () => requete.removeEventListener("change", rappel);
}
const mouvementReduitAppareil = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Un groupe de boutons à choix unique, façon menu de jeu
function Choix<T extends string>({
  nom,
  legende,
  aide,
  choix,
  valeur,
  onChange,
}: {
  nom: string;
  legende: string;
  aide: string;
  choix: { valeur: T; label: string }[];
  valeur: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="py-6">
      <legend className={titreSection}>{legende}</legend>
      <p className="mb-4 text-sm text-foreground/65">{aide}</p>
      <div className="flex flex-wrap gap-2">
        {choix.map((c) => (
          <label key={c.valeur} className="relative cursor-pointer">
            <input
              type="radio"
              name={nom}
              value={c.valeur}
              checked={valeur === c.valeur}
              onChange={() => onChange(c.valeur)}
              className="peer sr-only"
            />
            <span className="block border border-foreground/15 bg-black/30 px-4 py-2 font-titre text-sm tracking-[0.06em] text-foreground/60 uppercase transition-colors peer-checked:border-accent peer-checked:bg-accent/15 peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:text-foreground">
              {c.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Reglages() {
  const options = useOptions();
  const appareil = useSyncExternalStore(sAbonnerMouvement, mouvementReduitAppareil, () => false);

  const changer = (modif: Partial<Options>) => enregistrerOptions({ ...options, ...modif });

  return (
    <div className="mt-8">
      <div className="divide-y divide-foreground/15 border-y border-foreground/15">
        <Choix
          nom="vitesse"
          legende="Vitesse du texte"
          aide="La vitesse à laquelle le rescapé écrit ses répliques. « Instantanée » affiche chaque réplique d’un coup."
          choix={VITESSES}
          valeur={options.vitesse}
          onChange={(vitesse) => changer({ vitesse })}
        />

        <div className="py-6">
          <h2 id="titre-animations" className={titreSection}>
            Animations
          </h2>
          <p id="aide-animations" className="mb-4 text-sm text-foreground/65">
            Réduit les mouvements : plus de décor qui suit la souris, plus de secousses dans le train, plus de clignotements.
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={options.animationsReduites}
            aria-labelledby="titre-animations"
            aria-describedby="aide-animations"
            onClick={() => changer({ animationsReduites: !options.animationsReduites })}
            className="group flex items-center gap-3 outline-none"
          >
            <span className="relative h-7 w-12 rounded-full border border-foreground/25 bg-black/40 transition-colors group-aria-checked:border-accent group-aria-checked:bg-accent/30 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-accent">
              <span className="absolute top-1 left-1 h-[18px] w-[18px] rounded-full bg-foreground/60 transition-transform group-aria-checked:translate-x-5 group-aria-checked:bg-accent" />
            </span>
            <span className="font-titre text-sm tracking-[0.06em] uppercase">
              {options.animationsReduites ? "Animations réduites" : "Toutes les animations"}
            </span>
          </button>
          {appareil && (
            <p className="mt-3 text-sm text-foreground/55 italic">
              Votre appareil demande déjà moins d’animations : elles sont réduites dans tout le récit.
            </p>
          )}
        </div>

        <Choix
          nom="taille"
          legende="Taille du texte"
          aide="Agrandit le texte des pages et, davantage, celui des répliques."
          choix={TAILLES}
          valeur={options.texte}
          onChange={(texte) => changer({ texte })}
        />

        <section className="py-6" aria-labelledby="titre-apercu">
          <h2 id="titre-apercu" className={titreSection}>
            Aperçu
          </h2>
          <p className="mb-6 text-sm text-foreground/65">
            Essayez vos réglages ici : cliquez sur le texte ou utilisez les flèches pour avancer.
          </p>
          {/* key : l'aperçu repart du début quand la vitesse change */}
          <Dialogue
            key={options.vitesse}
            repliques={APERCU}
            emotion="calme"
            suite={{ href: "/chapitres/0", label: "Commencer le récit" }}
          />
        </section>
      </div>

      <button
        type="button"
        onClick={() => enregistrerOptions(OPTIONS_PAR_DEFAUT)}
        className="mt-6 text-sm text-foreground/60 underline underline-offset-4 transition-colors hover:text-foreground"
      >
        Rétablir les réglages par défaut
      </button>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Menu principal façon menu de jeu.
// Les routes seront créées avec les chapitres et les options.
const MENU = [
  { href: "/chapitres/0", label: "Lancer l'expérience" },
  { href: "/chapitres", label: "Choisir le chapitre" },
  { href: "/options", label: "Options" },
];

// Petits coins façon viseur, qui apparaissent sur le bouton sélectionné
const COINS = [
  "top-0 left-0 border-t-2 border-l-2",
  "top-0 right-0 border-t-2 border-r-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

export default function Header() {
  // -1 : aucun bouton sélectionné tant que l'utilisateur n'a rien survolé
  const [actif, setActif] = useState(-1);
  const actifRef = useRef(-1);
  const liens = useRef<(HTMLAnchorElement | null)[]>([]);

  const choisir = (i: number) => {
    actifRef.current = i;
    setActif(i);
  };

  // Navigation au clavier comme avec une manette : flèches haut / bas, puis Entrée
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const cible = e.target as HTMLElement | null;
      if (cible?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      const depart = actifRef.current < 0 ? (e.key === "ArrowDown" ? -1 : 0) : actifRef.current;
      const pas = e.key === "ArrowDown" ? 1 : -1;
      const suivant = (depart + pas + MENU.length) % MENU.length;
      choisir(suivant);
      liens.current[suivant]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-[min(30vw,520px)] min-w-[min(300px,88vw)] flex-col pt-[clamp(20px,4vh,44px)] pb-[calc(56px+3vh)] pl-[max(5vw,20px)]">
      {/* Titre du jeu en haut à gauche, façon couverture de carnet :
          une petite mention au-dessus, « Rescapé » en grand, et 2046 tamponné à l'encre laiton */}
      <div className="whitespace-nowrap">
        <p className="flex items-center gap-3 text-[clamp(10px,0.85vw,13px)] tracking-[0.32em] text-accent uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          Journal de bord · 2026 → 2046
        </p>
        <p className="mt-[clamp(8px,1.4vh,16px)] font-titre leading-[0.9] text-foreground uppercase [text-shadow:0_0_32px_var(--halo)]">
          <span className="block text-[clamp(46px,6.4vw,108px)] tracking-[0.02em]">Rescapé</span>
          <span className="mt-[clamp(4px,0.8vh,10px)] flex items-center gap-[0.45em] text-[clamp(26px,3.1vw,52px)]">
            <span className="text-foreground/70">de</span>
            <span className="titre-tampon">2046</span>
          </span>
        </p>
        <p className="mt-[clamp(14px,2.4vh,26px)] max-w-[34ch] border-l-2 border-accent/60 pl-3 text-[clamp(11px,0.95vw,14px)] leading-relaxed tracking-[0.2em] whitespace-normal text-foreground/65 uppercase">
          Vingt ans d&apos;avenir. Une seule mémoire qui s&apos;efface.
        </p>
      </div>

      {/* Menu : boutons fins empilés ; au survol, un trait apparaît sous le libellé */}
      <nav aria-label="Menu principal" className="pointer-events-auto mt-auto">
        <ul className="flex flex-col gap-[clamp(8px,1.4vh,14px)]">
          {MENU.map((item, i) => (
            <li key={item.href}>
              <Link
                ref={(el) => {
                  liens.current[i] = el;
                }}
                href={item.href}
                data-actif={actif === i}
                onMouseEnter={() => choisir(i)}
                onMouseLeave={() => choisir(-1)}
                onFocus={() => choisir(i)}
                onBlur={() => choisir(-1)}
                className="group relative flex items-center border border-foreground/12 bg-black/35 px-[clamp(20px,2vw,36px)] py-[clamp(10px,1.6vh,16px)] font-titre text-[clamp(18px,1.75vw,28px)] leading-tight tracking-[0.03em] text-foreground/55 uppercase transition-[color,border-color,background-color] duration-300 outline-none data-[actif=true]:border-foreground/25 data-[actif=true]:bg-black/55 data-[actif=true]:text-foreground"
              >
                {COINS.map((coin) => (
                  <span
                    key={coin}
                    aria-hidden="true"
                    className={`absolute -m-px h-3.5 w-3.5 border-accent opacity-0 transition-opacity duration-300 group-data-[actif=true]:opacity-100 ${coin}`}
                  />
                ))}
                <span className="relative inline-block pb-1">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-data-[actif=true]:scale-x-100"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

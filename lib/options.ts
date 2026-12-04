"use client";

import { useSyncExternalStore } from "react";
import { CLE_OPTIONS } from "./options-script";

// Réglages du visiteur (page /options), gardés dans le navigateur : ils marchent aussi hors ligne.
// Deux d'entre eux passent par des attributs sur <html>, que les CSS lisent :
//   data-animations="reduites" : coupe le parallaxe, les secousses et les clignotements ;
//   data-texte="grand"         : agrandit le texte.
// La vitesse du texte est lue directement par la boîte de dialogue.

export type Vitesse = "lente" | "normale" | "rapide" | "instantanee";
export type TailleTexte = "normal" | "grand";

export type Options = {
  vitesse: Vitesse;
  animationsReduites: boolean;
  texte: TailleTexte;
};

export const OPTIONS_PAR_DEFAUT: Options = { vitesse: "normale", animationsReduites: false, texte: "normal" };

// Multiplie le temps d'écriture de chaque lettre (0 : la réplique s'affiche d'un coup)
export const FACTEUR_VITESSE: Record<Vitesse, number> = { lente: 1.7, normale: 1, rapide: 0.45, instantanee: 0 };

// Prévient les composants ouverts quand les réglages changent
const EVENEMENT = "rescape-2046-options";

function valider(brut: unknown): Options {
  const o = (brut && typeof brut === "object" ? brut : {}) as Partial<Options>;
  return {
    vitesse: o.vitesse && o.vitesse in FACTEUR_VITESSE ? o.vitesse : OPTIONS_PAR_DEFAUT.vitesse,
    animationsReduites: o.animationsReduites === true,
    texte: o.texte === "grand" ? "grand" : "normal",
  };
}

function lireBrut() {
  try {
    return localStorage.getItem(CLE_OPTIONS) ?? "";
  } catch {
    return "";
  }
}

// Le même texte stocké donne toujours le même objet (exigé par useSyncExternalStore)
let cache: { brut: string; options: Options } | null = null;

export function lireOptions(): Options {
  const brut = lireBrut();
  if (cache?.brut !== brut) {
    let options = OPTIONS_PAR_DEFAUT;
    try {
      options = valider(brut ? JSON.parse(brut) : {});
    } catch {}
    cache = { brut, options };
  }
  return cache.options;
}

// Reporte les réglages sur <html>
export function appliquerOptions(options: Options) {
  const html = document.documentElement;
  if (options.animationsReduites) html.dataset.animations = "reduites";
  else delete html.dataset.animations;
  if (options.texte === "grand") html.dataset.texte = "grand";
  else delete html.dataset.texte;
}

export function enregistrerOptions(options: Options) {
  try {
    localStorage.setItem(CLE_OPTIONS, JSON.stringify(options));
  } catch {}
  appliquerOptions(options);
  window.dispatchEvent(new Event(EVENEMENT));
}

function sAbonner(rappel: () => void) {
  window.addEventListener(EVENEMENT, rappel);
  window.addEventListener("storage", rappel);
  return () => {
    window.removeEventListener(EVENEMENT, rappel);
    window.removeEventListener("storage", rappel);
  };
}

// Les réglages actuels, mis à jour dès qu'ils changent (réglages par défaut pendant le rendu serveur)
export function useOptions() {
  return useSyncExternalStore(sAbonner, lireOptions, () => OPTIONS_PAR_DEFAUT);
}

// Moins d'animations : demandé par l'appareil, ou choisi dans les options
export function moinsAnimations() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || lireOptions().animationsReduites;
}

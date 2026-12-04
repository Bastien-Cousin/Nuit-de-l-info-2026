"use client";

import { useEffect, type CSSProperties, type RefObject } from "react";
import { moinsAnimations } from "@/lib/options";

// Outils communs à tous les décors de chapitre.

// Générateur pseudo-aléatoire avec graine : le décor est identique côté serveur et navigateur
export function alea(graine: number) {
  let a = graine;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Profondeur d'une couche pour la parallaxe (plus le nombre est grand, plus elle bouge)
export const profondeur = (px: number) => ({ "--p": `${px}px` }) as CSSProperties;

// Parallaxe : la position de la souris est transmise au décor via --px et --py (entre -0.5 et 0.5)
export function useParallaxe(racine: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = racine.current;
    // Pas de parallaxe si le visiteur veut moins d'animations (appareil ou page Options)
    if (!el || moinsAnimations()) return;
    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--px", String(e.clientX / window.innerWidth - 0.5));
      el.style.setProperty("--py", String(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [racine]);
}

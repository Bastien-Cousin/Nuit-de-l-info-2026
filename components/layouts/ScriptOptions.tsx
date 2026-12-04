"use client";

import { SCRIPT_OPTIONS } from "@/lib/options-script";

// Script des réglages, lancé dans <head> avant le premier affichage.
// Côté navigateur, React le rend en text/plain : il n'est pas relancé, et React n'avertit plus
// d'un <script> rendu dans un composant (méthode du guide Next « preventing flash before hydration »).
export default function ScriptOptions() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT_OPTIONS }}
    />
  );
}

"use client";

import { useLayoutEffect } from "react";
import { appliquerOptions, lireOptions } from "@/lib/options";
import "./options.css";

// Remet les réglages du visiteur sur <html> au chargement.
// Le script de <head> le fait déjà avant l'affichage ; ceci couvre le mode développement,
// où React peut effacer les attributs posés par ce script.
export default function AppliquerOptions() {
  useLayoutEffect(() => {
    appliquerOptions(lireOptions());
  }, []);
  return null;
}

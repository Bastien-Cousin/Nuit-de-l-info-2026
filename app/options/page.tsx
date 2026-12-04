import type { Metadata } from "next";
import Link from "next/link";
import Reglages from "@/components/features/options/Reglages";

export const metadata: Metadata = {
  title: "Options | Rescapé de 2046",
  description: "Vitesse du texte, animations et taille du texte du récit Rescapé de 2046.",
};

export default function PageOptions() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 pt-8 pb-36 leading-relaxed sm:px-8 sm:pt-12 sm:pb-24">
      <Link href="/" className="text-sm text-accent underline underline-offset-4 hover:text-foreground">
        <span aria-hidden="true">‹ </span>Retour à l’accueil
      </Link>

      <h1 className="mt-8 font-titre text-3xl leading-tight sm:text-5xl">Options</h1>
      <p className="mt-4 text-foreground/80">
        Réglez le récit à votre façon. Vos choix sont gardés dans ce navigateur, même hors ligne.
      </p>

      <Reglages />
    </main>
  );
}

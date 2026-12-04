import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales | Rescapé de 2046",
  description: "Informations sur l’édition, l’hébergement et la confidentialité du site Rescapé de 2046.",
};

const titreSection = "mb-4 font-titre text-xl text-accent sm:text-2xl";
const listeInformations =
  "grid gap-x-6 gap-y-1 sm:grid-cols-[minmax(11rem,auto)_1fr] sm:gap-y-2 [&>dt]:font-medium [&>dd]:mb-2 sm:[&>dd]:mb-0";

export default function MentionsLegales() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 pt-8 pb-36 leading-relaxed sm:px-8 sm:pt-12 sm:pb-24">
      <Link href="/" className="text-sm text-accent underline underline-offset-4 hover:text-foreground">
        <span aria-hidden="true">‹ </span>Retour à l’accueil
      </Link>

      <h1 className="mt-8 font-titre text-3xl leading-tight sm:text-5xl">Mentions légales</h1>
      <p className="mt-4 text-foreground/80">
        Rescapé de 2046 est un récit interactif réalisé à l’occasion de la Nuit de l’Info 2026.
      </p>

      <div className="mt-8 divide-y divide-foreground/15 border-y border-foreground/15">
        <section className="py-6">
          <h2 className={titreSection}>Édition et publication</h2>
          <dl className={listeInformations}>
            <dt>Éditeur du site</dt>
            <dd>DELDALLE Pierre</dd>
            <dt>Adresse</dt>
            <dd>2 Rue de l'Espérance, 62100 Calais</dd>
            <dt>Téléphone</dt>
            <dd>06 95 91 98 04</dd>
            <dt>Contact</dt>
            <dd>pierredeldallepro@gmail.com</dd>
          </dl>
        </section>

        <section className="py-6">
          <h2 className={titreSection}>Hébergement</h2>
          <dl className={listeInformations}>
            <dt>Hébergeur</dt>
            <dd>Netlify</dd>
            <dt>Adresse</dt>
            <dd>101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis</dd>
          </dl>
        </section>
      </div>
    </main>
  );
}

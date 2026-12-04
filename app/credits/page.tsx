import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import eurotunnel from "@/public/illustrations/eurotunnel.webp";
import kps from "@/public/illustrations/LOGO_KPS.webp";
import redBull from "@/public/illustrations/red-bull.webp";

// Les défis relevés pendant la nuit. Sans logo, le nom s'affiche à la place.
const DEFIS: { nom: string; logo?: StaticImageData }[] = [
  { nom: "Nuit de l’Info" },
  { nom: "Eurotunnel", logo: eurotunnel },
  { nom: "Red Bull", logo: redBull },
  { nom: "KPS", logo: kps },
];

export const metadata: Metadata = {
  title: "Crédits | Rescapé de 2046",
  description: "L’équipe de Rescapé de 2046 et ses remerciements pour la Nuit de l’Info 2026.",
};

export default function Credits() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 pt-8 pb-36 leading-relaxed sm:px-8 sm:pt-12 sm:pb-24">
      <Link href="/" className="text-sm text-accent underline underline-offset-4 hover:text-foreground">
        <span aria-hidden="true">‹ </span>Retour à l’accueil
      </Link>

      <h1 className="mt-8 font-titre text-3xl leading-tight sm:text-5xl">Crédits</h1>

      <div className="mt-8 divide-y divide-foreground/15 border-y border-foreground/15">
        <section className="py-6">
          <h2 className="mb-4 font-titre text-xl text-accent sm:text-2xl">L’équipe</h2>
          <p><strong>Rescapé de 2046</strong> a été créé (avec amour et passion) pour la Nuit de l’Info 2026 par&nbsp;:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Bastien Cousin</li>
            <li>Pierre Deldalle</li>
          </ul>
        </section>

        <section className="py-6">
          <h2 className="mb-4 font-titre text-xl text-accent sm:text-2xl">Défis</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {DEFIS.map((defi) => (
              <li
                key={defi.nom}
                className="flex h-28 items-center justify-center rounded-sm border border-foreground/15 bg-[#f3eee6] p-4"
              >
                {defi.logo ? (
                  <Image src={defi.logo} alt={defi.nom} className="max-h-full w-auto object-contain" sizes="200px" />
                ) : (
                  <span className="text-center font-titre text-lg leading-tight text-[#1c1916]">{defi.nom}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="py-6">
          <h2 className="mb-4 font-titre text-xl text-accent sm:text-2xl">Remerciements</h2>
          <p>
            Un grand merci à notre IUT pour son soutien, ainsi qu’à toute l’équipe organisatrice
            de la Nuit de l’Info pour avoir rendu cette édition possible.
          </p>
          <p>
            Nous souhaitons remercier aussi :
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Léo Dehame, pour nous avoir fourni une image utilisée dans le site</li>
            <li>Rémi Synave, pour nous avoir autorisé à diffuser son image dans notre site</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import PhotoScotchee from "@/components/ui/PhotoScotchee";
import arbres from "@/public/illustrations/arbres.webp";
import eurotunnel from "@/public/illustrations/eurotunnel.webp";
import kps from "@/public/illustrations/LOGO_KPS.webp";
import nuitInfo from "@/public/illustrations/nuitinfo.webp";
import redBull from "@/public/illustrations/red-bull.webp";
import tourEiffel from "@/public/illustrations/toureiffel.webp";

// Les défis relevés pendant la nuit. Sans logo, le nom s'affiche à la place.
const DEFIS: { nom: string; logo?: StaticImageData }[] = [
  { nom: "Nuit de l’Info", logo: nuitInfo },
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
    <main className="relative mx-auto w-full max-w-3xl flex-1 px-5 pt-8 pb-36 leading-relaxed sm:px-8 sm:pt-12 sm:pb-24">
      <Link href="/" className="text-sm text-accent underline underline-offset-4 hover:text-foreground">
        <span aria-hidden="true">‹ </span>Retour à l’accueil
      </Link>

      <h1 className="mt-8 font-titre text-3xl leading-tight sm:text-5xl">Crédits</h1>

      {/* Deux souvenirs de l'expérience, scotchés dans les marges */}
      <PhotoScotchee image={arbres} legende="Chapitre 7 · les forêts de 2046" cote="gauche" incline={-4} haut="9rem" />
      <PhotoScotchee image={tourEiffel} legende="Chapitre 2 · Paris, 2046" cote="droite" incline={3} haut="17rem" />

      <div className="mt-8 divide-y divide-foreground/15 border-y border-foreground/15">
        <section className="py-6">
          <h2 className="mb-4 font-titre text-xl text-accent sm:text-2xl">L’équipe</h2>
          <p><strong>Rescapé de 2046</strong> a été créé (avec amour et passion) pour la Nuit de l’Info 2026 par&nbsp;:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Bastien Cousin</li>
            <li>Pierre Deldalle</li>
          </ul>
          <p className="mt-3 italic">
            Tous les deux étudiants en 3e année de BUT Informatique à l’IUT Informatique de Calais.
          </p>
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
          <h2 className="mb-4 font-titre text-xl text-accent sm:text-2xl">Images</h2>
          <p>
            Les photos du site viennent de{" "}
            <a
              href="https://www.freepik.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:text-foreground"
            >
              Freepik
            </a>
            . Nous n’avons utilisé que des images gratuites.
          </p>
          <p className="mt-3">Merci aussi à&nbsp;:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Rémi Synave, pour nous avoir autorisés à diffuser son image dans notre site</li>
            <li>Léo Dehame, pour nous avoir fourni une image utilisée dans le site</li>
          </ul>
        </section>

        <section className="py-6">
          <h2 className="mb-4 font-titre text-xl text-accent sm:text-2xl">Remerciements</h2>
          <p>
            Un grand merci à notre IUT pour son accueil dans les salles de classe, ainsi qu’à toute l’équipe organisatrice
            de la Nuit de l’Info pour avoir rendu cette édition possible.
          </p>
          <p className="mt-3">
            Et merci à Nathan, pour son soutien émotionnel à 3 h du matin.
          </p>
        </section>
      </div>
    </main>
  );
}

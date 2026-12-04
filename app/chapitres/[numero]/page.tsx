import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Buste from "@/components/features/accueil/Buste";
import SceneChapitre from "@/components/features/chapitre/SceneChapitre";
import { CHAPITRES, trouverChapitre } from "@/lib/chapitres";
import { suiteDe } from "@/lib/parcours";

// Tous les chapitres sont générés à l'avance : le récit marche aussi hors ligne
export function generateStaticParams() {
  return CHAPITRES.map((c) => ({ numero: String(c.numero) }));
}

export async function generateMetadata({ params }: PageProps<"/chapitres/[numero]">): Promise<Metadata> {
  const { numero } = await params;
  const chapitre = trouverChapitre(numero);
  return { title: chapitre ? `Chapitre ${chapitre.numero} : ${chapitre.titre}` : "Chapitre introuvable" };
}

// La page ne lit pas l'URL elle-même : le contenu qui dépend du numéro est dans <Suspense>,
// comme le recommande Next pour garder une navigation instantanée.
export default function PageChapitre({ params }: PageProps<"/chapitres/[numero]">) {
  return (
    <main className="relative min-h-dvh flex-1 overflow-hidden">
      <Suspense fallback={null}>
        <ContenuChapitre params={params} />
      </Suspense>
    </main>
  );
}

async function ContenuChapitre({ params }: Pick<PageProps<"/chapitres/[numero]">, "params">) {
  const { numero } = await params;
  const chapitre = trouverChapitre(numero);
  if (!chapitre) notFound();

  // Étape suivante dans l'ordre du récit (le chapitre train s'intercale avant le bilan)
  const suite = suiteDe(chapitre.numero);

  // Bilan : le rescapé au centre, titre et texte centrés
  const centree = chapitre.miseEnPage === "centree";

  return (
    <>
      {/* En-tête du chapitre */}
      <div className="relative z-10 px-[max(5vw,20px)] pt-[clamp(20px,4vh,44px)]">
        <Link
          href="/"
          className="font-titre text-xs tracking-[0.2em] text-foreground/50 uppercase transition-colors hover:text-foreground"
        >
          ‹ Menu
        </Link>
        <p
          className={`mt-5 flex items-center gap-3 text-xs tracking-[0.28em] text-accent uppercase ${centree ? "justify-center" : ""}`}
        >
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          Chapitre {chapitre.numero} · {chapitre.annee}
          {chapitre.lieu && ` · ${chapitre.lieu}`}
        </p>
        <h1
          className={`mt-2 font-titre text-[clamp(28px,3.2vw,52px)] leading-tight text-foreground uppercase [text-shadow:0_0_28px_var(--halo)] ${centree ? "text-center" : "max-w-[min(22ch,40vw)] max-md:max-w-none"}`}
        >
          {chapitre.titre}
        </h1>
      </div>

      {/* Le rescapé, à droite, qui raconte (au centre pour le bilan) */}
      <Buste
        className={
          centree
            ? "pointer-events-none absolute top-[27vh] bottom-0 left-1/2 z-10 w-[min(20vw,42vh)] -translate-x-1/2 max-md:w-[46vw] max-md:opacity-60"
            : "pointer-events-none absolute top-[24vh] right-[7vw] bottom-0 z-10 w-[min(22vw,46vh)] max-md:right-[-6vw] max-md:w-[48vw] max-md:opacity-50"
        }
      />

      {/* Décor et boîte de dialogue, qui avancent ensemble au fil du récit */}
      {/* key : on repart de la première réplique à chaque changement de chapitre */}
      <SceneChapitre key={chapitre.numero} chapitre={chapitre} suite={suite} />
    </>
  );
}

import Buste from "@/components/features/accueil/Buste";
import Lueurs from "@/components/features/accueil/Lueurs";
import Header from "@/components/layouts/Header";

export default function Home() {
  return (
    <>
      {/* Menu principal façon jeu : affiché seulement sur l'accueil */}
      <Header />

      <main className="relative min-h-dvh flex-1 overflow-hidden">
        <h1 className="sr-only">Rescapé de 2046, le récit d&apos;un homme revenu du futur</h1>

        {/* Lueurs qui se déplacent dans le fond */}
        <Lueurs />

        {/* Le rescapé, à droite : son corps descend jusqu'en bas, derrière le footer */}
        <Buste className="pointer-events-none absolute top-[12vh] right-[14vw] bottom-0 w-[min(28vw,56vh)] max-sm:right-[-8vw] max-sm:w-[62vw] max-sm:opacity-35" />
      </main>
    </>
  );
}

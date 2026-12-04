import { useEffect, useRef } from "react";
import Image from "next/image";
import { UI, type Langue } from "@/lib/train";
import { monterJeu, OBJETS } from "./jeu-pingu";
import "./jeu-pingu.css";

const TEXTES = {
  fr: {
    titre: "Le vestiaire de Pingu",
    mission: "Avant de partir sur la banquise, aidez Pingu à retrouver ses affaires.",
    regle: "Ouvrez deux casiers à la fois pour retrouver toutes les paires.",
    terrain: "Casiers",
    casier: "Casier",
    score: "Paires trouvées",
    coups: "Coups",
    temps: "Temps",
    paire: "Paire trouvée",
    different: "Deux objets différents. Les casiers se referment.",
    victoire: "Toutes les paires sont trouvées. Pingu est prêt pour la banquise !",
    fermer: "Revenir au récit",
    rejouer: "Rejouer",
  },
  en: {
    titre: "Pingu’s Locker Room",
    mission: "Help Pingu find his gear before heading out onto the ice.",
    regle: "Open two lockers at a time to find all the matching pairs.",
    terrain: "Lockers",
    casier: "Locker",
    score: "Pairs found",
    coups: "Moves",
    temps: "Time",
    paire: "Pair found",
    different: "Two different items. The lockers are closing.",
    victoire: "All pairs found. Pingu is ready to head out onto the ice!",
    fermer: "Back to the story",
    rejouer: "Play again",
  },
};

const NOMBRE_CASIERS = OBJETS.length * 2;

export default function JeuPingu({ langue, enPause }: { langue: Langue; enPause: boolean }) {
  const dialogue = useRef<HTMLDialogElement>(null);
  const t = TEXTES[langue];
  const autre = langue === "fr" ? "en" : "fr";

  useEffect(() => {
    const element = dialogue.current;
    if (element) return monterJeu(element);
  }, []);

  return (
    <>
      {enPause && (
        <section className="trn-jeu" aria-labelledby="trn-jeu-titre" lang={langue}>
          <p className="trn-jeu-entete">
            <span aria-hidden="true">🎲</span> {UI.jeuTitre[langue]}
            <span lang={autre} className="trn-jeu-traduction">{UI.jeuTitre[autre]}</span>
          </p>
          <h2 id="trn-jeu-titre" className="trn-jeu-titre">{t.titre}</h2>
          <p className="trn-jeu-texte">{UI.jeuTexte[langue]}</p>
          <button
            type="button"
            className="trn-jeu-bouton"
            aria-haspopup="dialog"
            onClick={() => {
              const element = dialogue.current;
              if (!element) return;
              element.showModal();
              element.querySelector("summary")?.focus();
            }}
          >
            <span aria-hidden="true">▶ </span>{UI.jeuBouton[langue]}
          </button>
        </section>
      )}

      <dialog
        ref={dialogue}
        className="pingu-jeu"
        lang={langue}
        aria-labelledby="pingu-titre"
        aria-describedby="pingu-regle"
        data-paire-trouvee={t.paire}
        data-different={t.different}
        data-victoire={t.victoire}
      >
        <div className="pingu-entete">
          <div className="pingu-titre">
            <span className="pingu-mascotte" aria-hidden="true">
              <span>🐧</span>
              <Image
                src="/illustrations/LOGO_KPS.webp"
                width={26}
                height={34}
                alt=""
                unoptimized
                loading="eager"
                onError={(event) => { event.currentTarget.hidden = true; }}
              />
            </span>
            <h2 id="pingu-titre">{t.titre}</h2>
          </div>
          <form method="dialog">
            <button type="submit">{t.fermer}</button>
          </form>
        </div>
        <p>{t.mission}</p>
        <p id="pingu-regle" className="pingu-regle">{t.regle}</p>

        <ul className="pingu-vestiaire" role="list" aria-label={t.terrain}>
          {Array.from({ length: NOMBRE_CASIERS }, (_, index) => (
            <li key={index}>
              <details className="pingu-casier" data-casier>
                <summary aria-label={`${t.casier} ${index + 1}`}>
                  <span>{index + 1}</span>
                </summary>
                <p className="pingu-objet">
                  <span data-icone aria-hidden="true" />
                  <span data-objet-fr lang="fr" />
                  <span data-objet-en lang="en" />
                </p>
              </details>
            </li>
          ))}
        </ul>

        <div className="pingu-actions">
          <div className="pingu-resultat">
            <div className="pingu-statistiques">
              <p className="pingu-score">{t.score} <span data-score>0</span> / {OBJETS.length}</p>
              <p>{t.coups} <span data-coups>0</span></p>
              <p>{t.temps} <span role="timer" data-chrono>00:00</span></p>
            </div>
            <output className="pingu-etat" aria-atomic="true" data-etat />
          </div>
          <button type="button" data-rejouer>{t.rejouer}</button>
        </div>
      </dialog>
    </>
  );
}

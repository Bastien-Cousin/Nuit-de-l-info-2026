export const OBJETS = [
  { icone: "🐟", fr: "Sardine", en: "Sardine" },
  { icone: "🧣", fr: "Écharpe", en: "Scarf" },
  { icone: "🔭", fr: "Longue-vue", en: "Spyglass" },
  { icone: "🛟", fr: "Bouée", en: "Life ring" },
  { icone: "🧤", fr: "Gants", en: "Gloves" },
  { icone: "🥾", fr: "Botte", en: "Boot" },
  { icone: "🎒", fr: "Sac à dos", en: "Backpack" },
  { icone: "🥽", fr: "Lunettes de ski", en: "Ski goggles" },
];

const DELAI_FERMETURE = 1100;

/** @param {HTMLDialogElement} dialogue */
export function monterJeu(dialogue) {
  const casiers = Array.from(dialogue.querySelectorAll("details[data-casier]"));
  const score = dialogue.querySelector("[data-score]");
  const compteurCoups = dialogue.querySelector("[data-coups]");
  const chrono = dialogue.querySelector("[data-chrono]");
  const etat = dialogue.querySelector("[data-etat]");
  const evenements = new AbortController();
  const options = { signal: evenements.signal };
  let paires = 0;
  let coups = 0;
  let fermeture;
  let tempsCumule = null;
  let debut;
  let intervalle;

  const casiersOuverts = () => casiers.filter((casier) => casier.open && !casier.hasAttribute("data-trouve"));
  const nom = (casier) => OBJETS[Number(casier.dataset.paire)][dialogue.lang === "en" ? "en" : "fr"];

  function afficherChrono() {
    const temps = (tempsCumule ?? 0) + (debut === undefined ? 0 : performance.now() - debut);
    const secondes = Math.floor(temps / 1000);
    const minutes = String(Math.floor(secondes / 60)).padStart(2, "0");
    chrono.textContent = `${minutes}:${String(secondes % 60).padStart(2, "0")}`;
  }

  function demarrerChrono() {
    if (debut !== undefined || paires === OBJETS.length || !dialogue.open) return;
    tempsCumule ??= 0;
    debut = performance.now();
    intervalle = window.setInterval(afficherChrono, 1000);
  }

  function arreterChrono() {
    if (debut === undefined) return;
    tempsCumule += performance.now() - debut;
    debut = undefined;
    window.clearInterval(intervalle);
    afficherChrono();
  }

  function melanger() {
    const cartes = OBJETS.flatMap((_, index) => [index, index]);
    for (let i = cartes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cartes[i], cartes[j]] = [cartes[j], cartes[i]];
    }

    window.clearTimeout(fermeture);
    fermeture = undefined;
    paires = 0;
    coups = 0;
    arreterChrono();
    tempsCumule = null;
    afficherChrono();
    score.textContent = "0";
    compteurCoups.textContent = "0";
    etat.textContent = "";
    casiers.forEach((casier, index) => {
      const paire = cartes[index];
      const objet = OBJETS[paire];
      casier.open = false;
      casier.removeAttribute("data-trouve");
      casier.querySelector("summary").removeAttribute("aria-disabled");
      casier.dataset.paire = String(paire);
      casier.querySelector("[data-icone]").textContent = objet.icone;
      casier.querySelector("[data-objet-fr]").textContent = objet.fr;
      casier.querySelector("[data-objet-en]").textContent = objet.en;
    });
  }

  // Le résumé conserve son comportement natif. L’ouverture d’une troisième porte,
  // la fermeture manuelle d’une carte et la réactivation d’une paire sont bloquées.
  dialogue.addEventListener("click", (event) => {
    const resume = event.target.closest("summary");
    if (!resume) return;
    const casier = resume.parentElement;
    if (casier.open || casiersOuverts().length >= 2) event.preventDefault();
  }, options);

  dialogue.addEventListener("toggle", (event) => {
    const casier = event.target;
    if (casier === dialogue) {
      if (!dialogue.open) arreterChrono();
      else if (tempsCumule !== null) demarrerChrono();
      return;
    }

    if (!casier.matches("details[data-casier]") || !casier.open || casier.hasAttribute("data-trouve") || fermeture !== undefined) return;

    demarrerChrono();
    const [premier, second] = casiersOuverts();
    if (!second) {
      etat.textContent = nom(premier);
      return;
    }

    coups++;
    compteurCoups.textContent = String(coups);

    if (premier.dataset.paire === second.dataset.paire) {
      for (const trouve of [premier, second]) {
        trouve.setAttribute("data-trouve", "");
        trouve.querySelector("summary").setAttribute("aria-disabled", "true");
      }
      paires++;
      score.textContent = String(paires);
      if (paires === OBJETS.length) arreterChrono();
      etat.textContent = paires === OBJETS.length
        ? dialogue.dataset.victoire
        : `${dialogue.dataset.paireTrouvee} · ${nom(premier)}`;
    } else {
      etat.textContent = `${nom(premier)} · ${nom(second)}. ${dialogue.dataset.different}`;
      fermeture = window.setTimeout(() => {
        premier.open = false;
        second.open = false;
        fermeture = undefined;
      }, DELAI_FERMETURE);
    }
  }, { ...options, capture: true });

  dialogue.querySelector("[data-rejouer]").addEventListener("click", () => {
    melanger();
    casiers[0].querySelector("summary").focus();
  }, options);

  // Les raccourcis du récit ne doivent pas changer de réplique sous la fenêtre.
  dialogue.addEventListener("keydown", (event) => {
    if (["Enter", " ", "ArrowLeft", "ArrowRight"].includes(event.key)) event.stopPropagation();
  }, options);

  melanger();
  return () => {
    evenements.abort();
    window.clearTimeout(fermeture);
    window.clearInterval(intervalle);
  };
}

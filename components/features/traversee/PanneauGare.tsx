"use client";

import { ETAPES, MESSAGES, UI, type Langue } from "@/lib/train";
import "./panneau-gare.css";

// Panneau d'affichage suspendu, comme dans une gare : texte ambre en points lumineux.
// Il montre l'état de la traversée (réseau, éclairage, mer, langue), l'avancement du trajet
// et annonce chaque événement dans les deux langues.

const CASES_TRAJET = 30;

export default function PanneauGare({ etape }: { etape: number }) {
  const e = ETAPES[etape];
  const langue = e.langue;
  const autre: Langue = langue === "fr" ? "en" : "fr";
  const message = e.evenement && MESSAGES[e.evenement];

  // Après le refus à la frontière, la navette fait le trajet dans l'autre sens
  const retour = etape >= ETAPES.findIndex((x) => x.evenement === "retour");
  const restant = Math.round(35 * (1 - e.avancement));
  const allumees = Math.round(e.avancement * CASES_TRAJET);

  const etats = [
    { titre: UI.reseau, valeur: e.reseau ? UI.enLigne : UI.horsLigne, alerte: !e.reseau },
    { titre: UI.eclairage, valeur: e.tunnel ? UI.tunnel : UI.jour, alerte: e.tunnel },
    { titre: UI.mer, valeur: e.remous ? UI.remous : UI.calme, alerte: Boolean(e.remous) },
    { titre: UI.langue, valeur: { fr: "FR", en: "EN" }, alerte: langue === "en", drapeau: true },
  ];

  return (
    <div className="pgr-panneau" role="group" aria-label={UI.etatTraversee[langue]}>
      {/* Bandeau du haut : la ligne et le sens du trajet */}
      <div className="pgr-entete">
        <span className="pgr-picto" aria-hidden="true">
          🚆
        </span>
        <span className="pgr-navette">{UI.navette[langue]}</span>
        <span className="pgr-ligne">{retour ? "Folkestone → Coquelles" : "Coquelles → Folkestone"}</span>
      </div>

      {/* Les quatre états, qui se retournent comme des palettes quand ils changent */}
      <dl className="pgr-etats">
        {etats.map((x) => (
          <div key={x.titre.fr} className="pgr-etat">
            <dt>{x.titre[langue]}</dt>
            <dd key={x.valeur[langue]} className="pgr-led pgr-palette" data-alerte={x.alerte}>
              {x.drapeau && <Drapeau pays={langue === "fr" ? "fr" : "uk"} />}
              {x.valeur[langue]}
            </dd>
          </div>
        ))}
      </dl>

      {/* Avancement : une rangée de points qui s'allument */}
      <div className="pgr-trajet">
        <span className="pgr-gare">Coquelles</span>
        <span className="pgr-points" aria-hidden="true">
          {Array.from({ length: CASES_TRAJET }, (_, i) => (
            <span key={i} className="pgr-point" data-allume={i < allumees} data-train={i === Math.max(0, allumees - 1)} />
          ))}
        </span>
        <span className="pgr-gare">Folkestone</span>
        <span key={`${retour}-${restant}`} className="pgr-led pgr-palette pgr-temps">
          {retour ? MESSAGES.retour.titre[langue] : restant > 0 ? `${restant} min` : UI.arrive[langue]}
        </span>
      </div>

      {/* Annonce de l'événement, qui clignote à son arrivée */}
      <div className="pgr-annonce" aria-live="polite">
        {message ? (
          <div key={etape} className="pgr-annonce-texte" data-evenement={e.evenement}>
            <span className="pgr-annonce-icone" aria-hidden="true">
              {message.icone === "🇬🇧" ? <Drapeau pays="uk" /> : message.icone === "🇫🇷" ? <Drapeau pays="fr" /> : message.icone}
            </span>
            <p>
              <strong className="pgr-led">{message.titre[langue]}</strong> · {message.detail[langue]}
              <span lang={autre} className="pgr-traduction">
                {message.titre[autre]} · {message.detail[autre]}
              </span>
            </p>
          </div>
        ) : (
          <p className="pgr-annonce-calme">
            <span className="pgr-annonce-label">{UI.annonce[langue]}</span> {UI.bonVoyage[langue]}
          </p>
        )}
      </div>
    </div>
  );
}

// Petit drapeau dessiné (les émojis drapeaux ne s'affichent pas sous Windows)
function Drapeau({ pays }: { pays: "fr" | "uk" }) {
  if (pays === "fr") return <span aria-hidden="true" className="pgr-drapeau pgr-drapeau-fr" />;
  return (
    <svg aria-hidden="true" className="pgr-drapeau" viewBox="0 0 60 30" preserveAspectRatio="none">
      <path d="M0 0v30h60V0z" fill="#1f3a7a" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#c8102e" strokeWidth="2" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

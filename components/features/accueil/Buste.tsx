import "./buste.css";

type BusteProps = {
  className?: string;
};

// Silhouette du rescapé, volontairement très simple : un rond pour la tête,
// un rectangle pour le corps, qui descend jusqu'en bas de l'écran (sous le footer).
// Couleurs : variables --silhouette et --rim (globals.css). Les lueurs sont dans Lueurs.tsx.
export default function Buste({ className }: BusteProps) {
  return (
    <div role="img" aria-label="Silhouette du rescapé aux lunettes rectangulaires" className={`buste flex flex-col items-center ${className ?? ""}`}>
      {/* Tête */}
      <div className="buste-forme relative aspect-square w-[62%] shrink-0 rounded-full">
        <span className="buste-lunettes" aria-hidden="true" />
      </div>

      {/* Corps */}
      <div className="buste-forme relative mt-[6%] w-full flex-1 rounded-t-[28px] border-b-0" />
    </div>
  );
}

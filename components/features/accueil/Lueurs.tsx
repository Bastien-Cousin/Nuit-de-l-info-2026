// Trois lueurs floues qui dérivent lentement dans la page, derrière le rescapé,
// sous un quadrillage discret. Styles : .lueur-* et .quadrillage dans globals.css.
export default function Lueurs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="lueur lueur-1" />
      <div className="lueur lueur-2" />
      <div className="lueur lueur-3" />
      <div className="quadrillage absolute inset-0" />
    </div>
  );
}

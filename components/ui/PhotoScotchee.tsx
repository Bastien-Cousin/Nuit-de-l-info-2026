import Image, { type StaticImageData } from "next/image";
import "./photo-scotchee.css";

type PhotoScotcheeProps = {
  image: StaticImageData;
  // Titre en grand sous la photo, au-dessus de la légende
  titre?: string;
  // Petite légende écrite à la main sous la photo
  legende: string;
  // Côté de la page où la photo est accrochée
  cote: "gauche" | "droite";
  // Inclinaison de la photo, en degrés
  incline?: number;
  // Position verticale depuis le haut de la page
  haut?: string;
};

// Photo de l'expérience accrochée en marge d'une page avec un bout de scotch, comme dans un carnet.
// Décorative : affichée seulement sur grand écran, là où il y a de la place sur les côtés.
export default function PhotoScotchee({ image, titre, legende, cote, incline = -3, haut = "10rem" }: PhotoScotcheeProps) {
  return (
    <figure
      aria-hidden="true"
      className={`photo-scotchee photo-scotchee-${cote}`}
      style={{ rotate: `${incline}deg`, top: haut }}
    >
      <Image src={image} alt="" className="photo-scotchee-image" sizes="220px" />
      <figcaption className="photo-scotchee-legende">
        {titre && <span className="photo-scotchee-titre">{titre}</span>}
        {legende}
      </figcaption>
    </figure>
  );
}

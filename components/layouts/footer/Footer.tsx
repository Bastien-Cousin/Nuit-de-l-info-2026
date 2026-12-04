import Link from "next/link";
import "./footer.css";

// Pied de page discret, aligné à gauche.
// Il flotte en bas de l'écran, par-dessus le décor (le rescapé passe dessous).
// Chaque lien existe en français et en anglais (le chapitre train passe la page en anglais)
const LIENS = [
  { href: "/mentions-legales", label: "Mentions légales", en: "Legal notice" },
  { href: "/credits", label: "Crédits", en: "Credits" },
];

export default function Footer() {
  return (
    <footer className="absolute inset-x-0 bottom-0 z-10 border-t border-foreground/10 bg-background/25">
      <ul className="flex flex-wrap items-center justify-start gap-x-6 gap-y-1 px-[max(4vw,16px)] py-3 text-xs text-foreground/55">
        <li>© 2026 Nuit de l&apos;Info</li>
        {LIENS.map((lien) => (
          <li key={lien.label}>
            <Link href={lien.href} className="transition-colors hover:text-foreground hover:underline">
              <span className="vf">{lien.label}</span>
              <span lang="en" className="ve">
                {lien.en}
              </span>
            </Link>
          </li>
        ))}
        <li>
          <a
            href="https://github.com/Bastien-Cousin/Nuit-de-l-info-2026"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground hover:underline"
          >
            GitHub
          </a>
        </li>
      </ul>
    </footer>
  );
}

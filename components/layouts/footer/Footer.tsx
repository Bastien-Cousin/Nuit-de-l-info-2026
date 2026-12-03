import Link from "next/link";

// Petit footer discret, aligné à droite sur une seule ligne.
// Il flotte en bas de l'écran, par-dessus le décor (le rescapé passe dessous).
const LIENS = [
  { href: "#", label: "Mentions légales" },
  { href: "#", label: "Accessibilité" },
  { href: "#", label: "Crédits" },
];

export default function Footer() {
  return (
    <footer className="absolute inset-x-0 bottom-0 z-10 border-t border-foreground/10 bg-background/25">
      <ul className="flex flex-wrap items-center justify-end gap-x-6 gap-y-1 px-[max(4vw,16px)] py-3 text-xs text-foreground/55">
        <li>© 2026 Nuit de l&apos;Info</li>
        {LIENS.map((lien) => (
          <li key={lien.label}>
            <Link href={lien.href} className="transition-colors hover:text-foreground hover:underline">
              {lien.label}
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

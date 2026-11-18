import Link from "next/link";

// Colonnes de liens (à adapter quand le sujet sera connu)
const FOOTER_SECTIONS = [
  {
    title: "Navigation",
    links: [
      { href: "/", label: "Accueil" },
      { href: "#", label: "Lien 1" },
      { href: "#", label: "Lien 2" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { href: "#", label: "À propos" },
      { href: "#", label: "FAQ" },
      { href: "#", label: "Contact" },
    ],
  },
];

const LEGAL_LINKS = [
  { href: "#", label: "Mentions légales" },
  { href: "#", label: "Confidentialité" },
];

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-foreground/10 bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        {/* Marque */}
        <div className="md:col-span-2">
          <Link href="/" className="text-lg font-bold">
            Logo
          </Link>
          <p className="mt-3 max-w-xs text-sm opacity-70">
            Courte description du projet, à remplacer une fois le sujet connu.
          </p>
        </div>

        {/* Colonnes de liens */}
        {FOOTER_SECTIONS.map((section) => (
          <nav key={section.title} aria-label={section.title}>
            <h2 className="text-sm font-semibold">{section.title}</h2>
            <ul className="mt-3 space-y-2">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Barre du bas */}
      <div className="border-t border-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs opacity-70 sm:flex-row">
          <p>© 2026 Nuit de l&apos;Info. Tous droits réservés.</p>
          <ul className="flex gap-4">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Special_Elite } from "next/font/google";
import "./globals.css";
import AppliquerOptions from "@/components/layouts/AppliquerOptions";
import Footer from "@/components/layouts/footer/Footer";
import ScriptOptions from "@/components/layouts/ScriptOptions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Police du titre et du menu : machine à écrire, comme le témoignage tapé par le rescapé
const specialElite = Special_Elite({
  variable: "--font-special-elite",
  weight: "400",
  subsets: ["latin"],
});

// Écriture à la main (fiches de notes des décors, lettre du chapitre 4)
const caveat = Caveat({
  variable: "--font-ecriture",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rescapé de 2046",
  description: "Le récit d'un rescapé revenu de 2046. Nuit de l'Info 2026.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${specialElite.variable} ${caveat.variable} h-full antialiased`}
      // Le script des réglages (et le chapitre train) posent des attributs sur <html> avant React
      suppressHydrationWarning
    >
      <head>
        {/* Réglages du visiteur (animations, taille du texte) appliqués avant le premier affichage */}
        <ScriptOptions />
      </head>
      <body className="relative flex min-h-dvh flex-col bg-background font-sans text-foreground">
        <AppliquerOptions />
        {children}
        <Footer />
      </body>
    </html>
  );
}

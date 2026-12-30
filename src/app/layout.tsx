import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ONLINE QUIZ — Plateforme d'évaluations scolaires et universitaires",
  description:
    "Créez, gérez, réalisez et analysez vos évaluations en toute simplicité. Solution EdTech professionnelle pour enseignants, étudiants et établissements.",
  keywords: ["évaluation", "quiz", "examen", "éducation", "enseignant", "étudiant"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#070B14] text-[#F4F7FC] antialiased">
        {children}
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#070B14]/95 backdrop-blur-md border-b border-[#25344A]">
      <div className="max-w-[1240px] mx-auto px-6 h-16 lg:h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#087CFF] to-[#18C8F4] flex items-center justify-center shadow-lg shadow-blue-500/30">
            <span className="text-white font-bold text-lg">Q</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-[#F4F7FC] group-hover:text-[#18C8F4] transition-colors">
            ONLINE QUIZ
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#fonctionnalites" className="text-[#A6B2C4] hover:text-[#F4F7FC] transition-colors text-sm font-medium">Fonctionnalités</a>
          <a href="#enseignants" className="text-[#A6B2C4] hover:text-[#F4F7FC] transition-colors text-sm font-medium">Enseignants</a>
          <a href="#etudiants" className="text-[#A6B2C4] hover:text-[#F4F7FC] transition-colors text-sm font-medium">Étudiants</a>
          <a href="#securite" className="text-[#A6B2C4] hover:text-[#F4F7FC] transition-colors text-sm font-medium">Sécurité</a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/enseignant/connexion" className="text-sm font-medium text-[#A6B2C4] hover:text-[#F4F7FC] transition-colors px-3 py-2">
            Connexion
          </Link>
          <Link href="/enseignant/inscription" className="btn-primary text-sm px-5 py-2.5">
            Créer un compte
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[#A6B2C4] hover:text-[#F4F7FC]"
          aria-label="Menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0B1220] border-t border-[#25344A] px-6 py-4 space-y-3">
          <a href="#fonctionnalites" onClick={() => setMobileOpen(false)} className="block py-2 text-[#A6B2C4] hover:text-[#F4F7FC]">Fonctionnalités</a>
          <a href="#enseignants" onClick={() => setMobileOpen(false)} className="block py-2 text-[#A6B2C4] hover:text-[#F4F7FC]">Enseignants</a>
          <a href="#etudiants" onClick={() => setMobileOpen(false)} className="block py-2 text-[#A6B2C4] hover:text-[#F4F7FC]">Étudiants</a>
          <a href="#securite" onClick={() => setMobileOpen(false)} className="block py-2 text-[#A6B2C4] hover:text-[#F4F7FC]">Sécurité</a>
          <div className="pt-3 border-t border-[#25344A] space-y-2">
            <Link href="/enseignant/connexion" className="block py-2 text-[#A6B2C4]" onClick={() => setMobileOpen(false)}>Connexion</Link>
            <Link href="/enseignant/inscription" className="btn-primary block text-center py-2.5" onClick={() => setMobileOpen(false)}>Créer un compte</Link>
          </div>
        </div>
      )}
    </header>
  );
}

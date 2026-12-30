"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EspaceEtudiantPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const cleaned = code.trim().toUpperCase();
    if (!cleaned || cleaned.length < 4) {
      setError("Veuillez saisir un code d’évaluation valide.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/evaluations/by-code?code=${encodeURIComponent(cleaned)}`);
      if (!res.ok) {
        setError("Code invalide ou évaluation non accessible.");
        setLoading(false);
        return;
      }
      router.push(`/etudiant/identification?code=${cleaned}`);
    } catch {
      setError("Impossible de vérifier le code. Réessayez.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#070B14]">
      <div className="w-full max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#087CFF] to-[#18C8F4] flex items-center justify-center shadow-lg shadow-blue-500/30">
            <span className="text-white font-bold text-2xl">Q</span>
          </div>
        </Link>

        <h1 className="text-2xl font-bold text-[#F4F7FC] mb-2">Espace étudiant</h1>
        <p className="text-[#A6B2C4] text-sm mb-8">
          Saisissez le code fourni par votre enseignant pour accéder à l’évaluation.
        </p>

        <div className="card text-left">
          <form onSubmit={handleContinue} className="space-y-5">
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-[#A6B2C4] mb-1.5">
                Code d’évaluation
              </label>
              <input
                id="code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Ex : MATH2024"
                className="w-full px-4 py-3.5 rounded-lg bg-[#15243A] border border-[#25344A] text-[#F4F7FC] placeholder-[#75849A] focus:outline-none focus:border-[#087CFF] focus:ring-1 focus:ring-[#087CFF] text-center text-lg tracking-widest font-mono uppercase"
                maxLength={12}
                autoComplete="off"
                required
              />
            </div>

            {error && (
              <div className="px-4 py-3 rounded-lg bg-[#F04468]/10 border border-[#F04468]/30 text-[#F04468] text-sm">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
              {loading ? "Vérification..." : "Continuer"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-sm text-[#75849A]">
          Vous êtes enseignant ?{" "}
          <Link href="/enseignant/connexion" className="text-[#18C8F4] hover:underline">
            Accéder à l’espace enseignant
          </Link>
        </p>
      </div>
    </div>
  );
}

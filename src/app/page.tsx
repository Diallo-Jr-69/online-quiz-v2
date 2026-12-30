import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Book3D } from "@/components/3d/Book3D";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      {/* ===== HERO ===== */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <p className="text-[#18C8F4] font-medium tracking-wide text-sm uppercase">
              Plateforme EdTech professionnelle
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-tight text-[#F4F7FC]">
              Créez, gérez et analysez
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#087CFF] to-[#18C8F4]">
                vos évaluations
              </span>
              en toute confiance
            </h1>

            <p className="text-[#A6B2C4] text-lg max-w-lg leading-relaxed">
              ONLINE QUIZ permet aux enseignants de concevoir des évaluations
              complètes, aux étudiants de les réaliser dans un environnement
              sécurisé, et aux établissements de suivre les résultats avec
              précision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/enseignant"
                className="btn-primary inline-flex items-center justify-center gap-2 text-base px-8 py-3.5"
              >
                Espace enseignant
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              <Link
                href="/etudiant"
                className="btn-secondary inline-flex items-center justify-center gap-2 text-base px-8 py-3.5"
              >
                Espace étudiant
              </Link>
            </div>

            <p className="text-[#75849A] text-sm">
              Utilisé par des établissements scolaires et universitaires
            </p>
          </div>

          <div className="relative h-[380px] lg:h-[460px] flex items-center justify-center">
            <Book3D />
          </div>
        </div>
      </section>

      {/* ===== FONCTIONNALITÉS ===== */}
      <section id="fonctionnalites" className="py-20 bg-[#0B1220]">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#F4F7FC] mb-4">
              Fonctionnalités principales
            </h2>
            <p className="text-[#A6B2C4] max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour gérer le cycle complet des
              évaluations, de la création à l’analyse des résultats.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard icon="📝" title="Création d'évaluations" description="Construisez des sujets complets avec plusieurs types de questions, points et durées." />
            <FeatureCard icon="👥" title="Gestion des participants" description="Suivez les inscriptions, les participations et les statuts de correction en temps réel." />
            <FeatureCard icon="⚡" title="Correction automatique" description="Les questions objectives sont corrigées instantanément avec notation partielle." />
            <FeatureCard icon="✍️" title="Correction manuelle" description="Corrigez les réponses longues, ajoutez des commentaires et attribuez les points." />
            <FeatureCard icon="📊" title="Statistiques avancées" description="Graphiques, moyennes, taux de réussite et analyses détaillées par évaluation." />
            <FeatureCard icon="📤" title="Exportation des résultats" description="Générez des documents PDF, Word et Excel professionnels en un clic." />
          </div>
        </div>
      </section>

      {/* ===== POUR LES ENSEIGNANTS ===== */}
      <section id="enseignants" className="py-20">
        <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#F4F7FC] mb-6">
              Conçu pour les enseignants
            </h2>
            <ul className="space-y-4 text-[#A6B2C4]">
              <li className="flex gap-3">
                <span className="text-[#18C8F4] font-bold">01</span>
                Préparez votre sujet avec des questions variées (choix unique, multiples, vrai/faux, réponses courtes et longues).
              </li>
              <li className="flex gap-3">
                <span className="text-[#18C8F4] font-bold">02</span>
                Publiez l’évaluation et partagez un code d’accès unique avec vos étudiants.
              </li>
              <li className="flex gap-3">
                <span className="text-[#18C8F4] font-bold">03</span>
                Suivez les participations en direct et corrigez les copies manuellement ou automatiquement.
              </li>
              <li className="flex gap-3">
                <span className="text-[#18C8F4] font-bold">04</span>
                Consultez les statistiques et exportez les résultats sous différents formats.
              </li>
            </ul>
            <Link href="/enseignant" className="btn-primary inline-flex mt-8 px-6 py-3">
              Accéder à l’espace enseignant
            </Link>
          </div>
          <div className="card h-72 flex items-center justify-center text-[#75849A]">
            <p className="text-center">
              Aperçu tableau de bord enseignant
              <br />
              <span className="text-sm">(interface complète à venir)</span>
            </p>
          </div>
        </div>
      </section>

      {/* ===== POUR LES ÉTUDIANTS ===== */}
      <section id="etudiants" className="py-20 bg-[#0B1220]">
        <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 card h-72 flex items-center justify-center text-[#75849A]">
            <p className="text-center">
              Interface d’évaluation étudiant
              <br />
              <span className="text-sm">(chronomètre + questions)</span>
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-[#F4F7FC] mb-6">
              Simple pour les étudiants
            </h2>
            <ul className="space-y-4 text-[#A6B2C4]">
              <li className="flex gap-3">
                <span className="text-[#087CFF] font-bold">•</span>
                Saisissez le code fourni par votre enseignant.
              </li>
              <li className="flex gap-3">
                <span className="text-[#087CFF] font-bold">•</span>
                Identifiez-vous rapidement (nom, prénom, matricule).
              </li>
              <li className="flex gap-3">
                <span className="text-[#087CFF] font-bold">•</span>
                Répondez dans une interface épurée avec chronomètre.
              </li>
              <li className="flex gap-3">
                <span className="text-[#087CFF] font-bold">•</span>
                Consultez vos résultats dès qu’ils sont disponibles.
              </li>
            </ul>
            <Link href="/etudiant" className="btn-secondary inline-flex mt-8 px-6 py-3">
              Accéder à l’espace étudiant
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SÉCURITÉ ===== */}
      <section id="securite" className="py-20">
        <div className="max-w-[1240px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#F4F7FC] mb-4">
            Sécurité et fiabilité
          </h2>
          <p className="text-[#A6B2C4] max-w-2xl mx-auto mb-12">
            Protection des comptes, sessions sécurisées, limitation des
            tentatives, journalisation des actions sensibles et isolation
            stricte des données entre enseignants.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Hachage des mots de passe", "Sessions sécurisées", "Contrôle des rôles", "Journal d’activité"].map((item) => (
              <div key={item} className="card text-center py-8">
                <div className="text-2xl mb-3">🔒</div>
                <p className="font-medium text-[#F4F7FC]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

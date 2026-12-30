import Link from "next/link";

export default function EnseignantDashboardPage() {
  return (
    <div className="min-h-screen bg-[#070B14] text-[#F4F7FC]">
      <div className="flex">
        <aside className="hidden lg:flex w-[260px] min-h-screen bg-[#0B1220] border-r border-[#25344A] flex-col">
          <div className="p-5 border-b border-[#25344A]">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#087CFF] to-[#18C8F4] flex items-center justify-center">
                <span className="text-white font-bold">Q</span>
              </div>
              <span className="font-bold">ONLINE QUIZ</span>
            </Link>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {[
              { label: "Tableau de bord", href: "/enseignant", active: true },
              { label: "Mes évaluations", href: "/enseignant/evaluations" },
              { label: "Créer une évaluation", href: "/enseignant/creer" },
              { label: "Participants", href: "/enseignant/participants" },
              { label: "Copies et corrections", href: "/enseignant/corrections" },
              { label: "Statistiques", href: "/enseignant/statistiques" },
              { label: "Paramètres", href: "/enseignant/parametres" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  item.active
                    ? "bg-[#15243A] text-[#18C8F4] border border-[#087CFF]/30"
                    : "text-[#A6B2C4] hover:bg-[#15243A] hover:text-[#F4F7FC]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-[#25344A]">
            <Link
              href="/enseignant/connexion"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#F04468] hover:bg-[#F04468]/10 transition-colors"
            >
              Déconnexion
            </Link>
          </div>
        </aside>

        <main className="flex-1">
          <header className="h-16 border-b border-[#25344A] flex items-center justify-between px-6 bg-[#0B1220]/50">
            <h1 className="text-lg font-semibold">Tableau de bord</h1>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-[#A6B2C4] hover:text-[#F4F7FC]">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#087CFF] flex items-center justify-center text-sm font-medium">E</div>
                <span className="text-sm text-[#A6B2C4] hidden sm:block">Enseignant</span>
              </div>
            </div>
          </header>

          <div className="p-6 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Total évaluations", value: "0", icon: "📋" },
                { label: "Publiées", value: "0", icon: "🟢" },
                { label: "Brouillons", value: "0", icon: "📝" },
                { label: "Participants", value: "0", icon: "👥" },
                { label: "Copies à corriger", value: "0", icon: "✍️" },
              ].map((card) => (
                <div key={card.label} className="card py-5">
                  <div className="text-2xl mb-2">{card.icon}</div>
                  <p className="text-2xl font-bold text-[#F4F7FC]">{card.value}</p>
                  <p className="text-sm text-[#75849A] mt-1">{card.label}</p>
                </div>
              ))}
            </div>

            <div className="card">
              <h2 className="text-xl font-semibold mb-2">Bienvenue sur ONLINE QUIZ</h2>
              <p className="text-[#A6B2C4] mb-6">
                Votre espace enseignant est prêt. Commencez par créer votre première évaluation.
              </p>
              <Link href="/enseignant/creer" className="btn-primary inline-flex">
                Créer une évaluation
              </Link>
            </div>

            <div className="card">
              <h3 className="font-semibold mb-4">Évaluations récentes</h3>
              <p className="text-[#75849A] text-sm py-8 text-center">
                Aucune évaluation pour le moment.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

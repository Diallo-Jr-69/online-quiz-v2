import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="bg-[#0B1220] border-t border-[#25344A] pt-16 pb-8">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#087CFF] to-[#18C8F4] flex items-center justify-center">
                <span className="text-white font-bold">Q</span>
              </div>
              <span className="font-bold text-[#F4F7FC]">ONLINE QUIZ</span>
            </div>
            <p className="text-[#75849A] text-sm leading-relaxed">
              Plateforme EdTech complète pour la création, la gestion et
              l’analyse des évaluations scolaires et universitaires.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#F4F7FC] mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#fonctionnalites" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Fonctionnalités</a></li>
              <li><a href="#enseignants" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Pour les enseignants</a></li>
              <li><a href="#etudiants" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Pour les étudiants</a></li>
              <li><a href="#securite" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Sécurité</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#F4F7FC] mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/enseignant/connexion" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Connexion enseignant</Link></li>
              <li><Link href="/etudiant" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Espace étudiant</Link></li>
              <li><Link href="/admin" className="text-[#A6B2C4] hover:text-[#18C8F4] transition-colors">Administration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#F4F7FC] mb-4">Informations</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-[#A6B2C4]">Conditions d’utilisation</span></li>
              <li><span className="text-[#A6B2C4]">Politique de confidentialité</span></li>
              <li><span className="text-[#A6B2C4]">Contact</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#25344A] pt-6 text-center text-sm text-[#75849A]">
          <p>© {new Date().getFullYear()} ONLINE QUIZ. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

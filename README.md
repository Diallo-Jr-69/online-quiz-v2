# ONLINE QUIZ v2

Plateforme EdTech complète pour la création, la gestion, la réalisation, la correction et l'analyse des évaluations scolaires et universitaires.

## Identité

- **Nom** : ONLINE QUIZ
- **Palette** : Noir / Bleu / Cyan (fond sombre professionnel)
- **Espaces** : Enseignant · Étudiant · Administration (strictement séparés)

## Stack

- Next.js 15+ (App Router) + TypeScript
- Tailwind CSS v4
- Prisma + PostgreSQL (à venir)
- NextAuth / sessions sécurisées
- Three.js (animation livre 3D)
- Exports PDF / Word / Excel

## Démarrage local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Structure principale

```
src/
├── app/
│   ├── page.tsx                 # Accueil public
│   ├── enseignant/              # Espace enseignant
│   ├── etudiant/                # Espace étudiant
│   └── admin/                   # Administration
├── components/
│   ├── layout/                  # Header, Footer, Sidebar
│   ├── ui/                      # Boutons, cartes, etc.
│   └── 3d/                      # Livre 3D
└── styles/globals.css           # Palette & design system
```

## Statut

Version initiale déployable : page publique, connexion enseignant, espace étudiant (code), tableau de bord enseignant (skeleton).

Les fonctionnalités métier (création d’évaluations, corrections, exports, base de données) sont en cours de construction selon la spécification complète.

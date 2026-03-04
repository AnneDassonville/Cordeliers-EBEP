# Générateur d’adaptations EBEP/ULIS (MVP)

Application interne collège pour générer des blocs d’adaptations pédagogiques **prêts à copier-coller dans Pronote**, sans stocker de données sensibles.

## 1) Architecture + choix techniques

- **Next.js 14 (App Router) + TypeScript + Tailwind CSS** : UI simple, rapide, responsive, accessible.
- **Prisma + SQLite** : robuste et portable en local (`prisma/dev.db`), plus fiable qu’un simple JSON en cas d’écritures concurrentes.
- **API routes serveur** : génération, CRUD banque, CRUD ressources, journal anonymisé, export CSV, export PDF.
- **PDF côté serveur** via `pdf-lib` : téléchargement immédiat du bloc.
- **Tests unitaires Vitest** : vérification des règles métier de génération.

## 2) Fonctionnalités MVP

### `/generate`
- Menus : discipline, type de tâche, besoin principal, niveau d’aide.
- Option **Mode Copie Pronote** (sans emoji, lignes courtes, puces simples).
- Insertion de ressources (check-list, trame, lexique).
- Actions : **Générer**, **Copier**, **Télécharger en PDF**, **Partager un lien** (URL paramétrée).

### `/library`
- Banque d’adaptations : **ajout/modification/suppression**.
- Indexation par `(discipline, taskType, need, level)`.
- Filtres + recherche rapide par combinaisons.

### `/resources`
- Gestion de modèles réutilisables (check-list, trames, lexiques).

### `/logs`
- Journal anonymisé des actions (date + action uniquement).
- Export CSV du journal.

## 3) RGPD (important)

Cette application est conçue pour **éviter toute donnée personnelle/sensible** :

- ✅ Autorisé : besoins pédagogiques, types de tâches, adaptations.
- ❌ Interdit : diagnostic, données de santé, nom/prénom élève, commentaires sensibles.
- Le journal contient uniquement : `date` + `action`.

## 4) Installation & lancement

```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

Application : `http://localhost:3000`

## 5) Scripts

- `npm run dev` : développement
- `npm run build` : build production
- `npm run start` : lancer build
- `npm run lint` : lint
- `npm run seed` : injecter la banque initiale
- `npm run test` : tests unitaires

## 6) Variables d’environnement

Fichier `.env` :

```env
DATABASE_URL="file:./dev.db"
APP_PASSWORD="college-ulis"
```

> `APP_PASSWORD` est réservé à une auth simple ultérieure (mot de passe établissement).

## 7) Seed initial

Le seed crée une base de départ pour **Français + Maths** :
- 5 tâches × 6 besoins × 2 niveaux (`moyen`, `fort`) = 120 blocs minimum.
- + variantes `léger` sur la même grille.
- + 3 ressources de départ.

## 8) Guide coordo ULIS

### Enrichir la banque
1. Ouvrir `/library`.
2. Sélectionner discipline + tâche + besoin + niveau.
3. Rédiger un bloc court (6–12 lignes).
4. Enregistrer.

### Règles d’écriture recommandées
- Toujours inclure :
  - adaptation de la **consigne** ;
  - adaptation **quantité/temps** ;
  - adaptation d’**outil** (lexique/schéma/check-list/trame) ;
  - en évaluation : adaptation du **barème/démarche**.
- Rester actionnable, neutre, non infantilisant.
- Éviter tout jargon médical.
- Ne jamais nommer un élève.

### Exemples (style attendu)
- « Consigne reformulée en 2 étapes numérotées avec verbe d’action explicite. »
- « Temps majoré de 30 %, volume réduit au noyau de compétence visée. »
- « Appui sur check-list de vérification et lexique de mots-clés disciplinaires. »

## 9) Arborescence complète

```text
.
├── README.md
├── app
│   ├── api
│   │   ├── adaptations
│   │   │   ├── [id]
│   │   │   │   └── route.ts
│   │   │   └── route.ts
│   │   ├── export
│   │   │   ├── logs
│   │   │   │   └── route.ts
│   │   │   └── pdf
│   │   │       └── route.ts
│   │   ├── generate
│   │   │   └── route.ts
│   │   ├── logs
│   │   │   └── route.ts
│   │   └── resources
│   │       ├── [id]
│   │       │   └── route.ts
│   │       └── route.ts
│   ├── generate
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── library
│   │   └── page.tsx
│   ├── logs
│   │   └── page.tsx
│   ├── page.tsx
│   └── resources
│       └── page.tsx
├── components
│   └── NavBar.tsx
├── lib
│   ├── generator.ts
│   ├── prisma.ts
│   └── types.ts
├── package.json
├── postcss.config.js
├── prisma
│   ├── schema.prisma
│   └── seed.ts
├── tailwind.config.ts
├── tests
│   └── generator.test.ts
├── tsconfig.json
└── vitest.config.ts
```

## 10) Checklist de validation

- [ ] L’app démarre en local (`npm run dev`).
- [ ] Les pages `/generate`, `/library`, `/resources`, `/logs` sont accessibles.
- [ ] Génération d’un bloc conforme (6–12 lignes, règles minimales respectées).
- [ ] Copie + export PDF + partage de lien fonctionnels.
- [ ] CRUD banque et ressources opérationnels.
- [ ] Journal anonymisé + export CSV opérationnels.
- [ ] Seed injecté (>= 60 blocs demandés, ici > 120).
- [ ] Aucune donnée élève / santé dans le schéma et les logs.

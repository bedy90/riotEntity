# Plan — Mises à jour de dépendances différées (post-stabilisation pipeline)

Contexte : suite à la stabilisation du pipeline `scripts/` (CommonJS) et à l'audit de dépendances du
2025-12-11 (voir [analyse-projet-2025-12-11.md](analyse-projet-2025-12-11.md), dans le même dossier
`documentation/plan/completed/`), 5 chantiers restent
ouverts (le 5e ajouté le 2025-12-12, suite à l'investigation sur le support `require()`/CommonJS pour
les consommateurs tiers du package publié). `typescript` 7.x et `chalk` 5/6 sont volontairement
exclus (voir section « Exclus » en bas) — pas de bénéfice ou écosystème pas prêt.

Chaque groupe ci-dessous est pensé comme une future Feature/User Story Azure DevOps, avec ses Tasks.

---

## Groupe 1 — Upgrade `ts-morph` 25 → 28

**Type suggéré** : User Story / Task technique isolée
**Risque** : Modéré
**Effort** : S (petit, validation ciblée)
**Dépendances** : Aucune — indépendant des autres groupes

### Contexte
`ts-morph` est le cœur du générateur de code (`scripts/entities/`, `scripts/index/`,
`scripts/interface-parser.ts`). Surface d'API utilisée : `Project`, `getInterfaces()`,
`getTypeAliases()`, `getProperties()`, `getType()`, `getText()`, `getName()`, `getJsDocs()` — des
méthodes de base, stables historiquement. Les breaking changes de la v28 concernent surtout la
version TypeScript interne embarquée (vendorée via `@ts-morph/common`, indépendante de notre propre
devDependency `typescript`).

### Tâches
1. Bump `ts-morph` `^25.0.1` → `^28.0.0` en isolation (pas d'autre changement dans le même commit).
2. Consulter `packages/ts-morph/breaking-changes.md` sur le repo `dsherret/ts-morph` pour les
   versions 26, 27, 28 — vérifier spécifiquement les méthodes listées ci-dessus.
3. Lancer `generate:index`, `generate:schema`, `generate:validator` ; comparer l'arborescence
   `generate/interface/**` générée avant/après le bump (diff) pour détecter une régression silencieuse.
4. Relancer la suite complète : `tsc --noEmit`, `eslint .`, `npm test`, `npm run build:full`.

### Critères d'acceptation
- Les 4 commandes `generate*` s'exécutent sans erreur.
- Aucune différence inattendue dans les fichiers générés (ou différences documentées/justifiées).
- `tsc`, `eslint`, `jest`, `build:full` restent verts.

### Plan de retour arrière
Revenir à `^25.0.1` si l'arborescence générée diverge sans explication.

---

## Groupe 2 — Écosystème de test : `jest` 29 → 30 (+ `@jest/globals`, `@types/jest`, `ts-jest`, `ts-jest-resolver`, `jest-junit`)

**Type suggéré** : Feature (plusieurs paquets couplés doivent bouger ensemble)
**Risque** : Modéré
**Effort** : M
**Dépendances** : Aucune technique, mais corrige aussi la vulnérabilité `uuid` (moderate) restée
ouverte dans `npm audit` — bonus sécurité du même chantier.

### Contexte
`jest.config.js` utilise le preset ESM de `ts-jest` (`ts-jest/presets/default-esm`, `useESM: true`,
`ts-jest-resolver`). Jest 30 introduit des changements documentés :
- Node minimum relevé à 18.x (sans impact, on est sur Node 22)
- `jest.genMockFromModule` supprimé → remplacé par `jest.createMockFromModule`
- Alias de matchers dépréciés depuis Jest 26 **supprimés**
- CLI : `--testPathPattern` renommé `--testPathPatterns`
- `jest-environment-jsdom` passe à jsdom 26 (sans impact ici, `testEnvironment: 'node'`)
- TypeScript peut signaler de nouvelles erreurs sur `toHaveBeenCalledWith` si les types ne matchent
  pas la signature réelle de la fonction

`ts-jest` et `ts-jest-resolver` doivent suivre vers une ligne compatible peer avec Jest 30.
`jest-junit` 16→17 corrige au passage la vulnérabilité `uuid` (moderate) identifiée dans l'audit.

### Tâches
1. Grep du repo et de la config CI (pipelines Azure DevOps / GitHub Actions) pour tout usage de
   `--testPathPattern` ou `jest.genMockFromModule` (aucun usage connu actuellement, à confirmer).
2. Bump groupé : `jest`, `@jest/globals`, `@types/jest` → 30.x ; `ts-jest` → version compatible
   Jest 30 ; `ts-jest-resolver` si nécessaire ; `jest-junit` → `17.0.0`.
3. Vérifier que le preset `ts-jest/presets/default-esm` existe toujours dans la ligne `ts-jest` 30.
4. Relancer `npm test` (19 tests actuels) + vérifier le rapport de couverture et le XML `jest-junit`
   si utilisé par une CI.
5. Revalider les 2 fichiers de test existants (`AccountValidator.test.ts`, `SummonerValidator.test.ts`)
   pour d'éventuelles nouvelles erreurs de typage sur les assertions `toHaveBeenCalledWith`.

### Critères d'acceptation
- `npm test` reste vert (19/19 ou plus).
- `npm audit` ne montre plus la vulnérabilité `uuid`/`jest-junit`.
- Aucune régression de CI (si rapport JUnit consommé ailleurs).

---

## Groupe 3 — `ts-to-zod` 3 → 5 (à coupler avec la reprise de la génération Zod)

**Type suggéré** : Task, à rattacher à l'Epic/Feature qui réactivera la génération schema/validator
(actuellement stubbée `"Coming soon !"` dans `generate-entities-clean.ts`)
**Risque** : Faible
**Effort** : S
**Dépendances** : Ne pas faire isolément — n'a de sens que quand le chantier plus large « réactiver
la génération Zod » est repris, car `ts-to-zod` est actuellement hors du chemin critique (config déjà
supprimée du repo, régénérée à la volée par `scripts/generateJsonSchema.cjs`).

### Contexte
`ts-to-zod` v5 vise justement une meilleure compatibilité avec Zod v4 (notre version actuelle,
`4.6.7`) — la mise à jour serait plutôt bénéfique qu'à risque. Mais l'outil n'est appelé qu'à la main
(`npm run generate:ts-to-zod`), en parallèle du générateur maison basé sur `ts-morph` — son rôle exact
dans le pipeline final reste à trancher.

### Tâches
1. Bump `ts-to-zod` `^3.15.0` → `^5.1.0`.
2. Régénérer la config via `npm run generate:configFile`.
3. Lancer `npm run generate:ts-to-zod` sur une interface d'exemple, valider que le schéma produit
   compile et valide correctement avec `zod@4.6.7`.
4. **Décision produit à prendre** (pas juste technique) : garde-t-on `ts-to-zod` comme voie de
   génération alternative/parallèle, ou le remplace-t-on entièrement par le générateur maison
   (`scripts/index/generate-validator.ts`) une fois celui-ci terminé ?

### Critères d'acceptation
- Schéma généré par `ts-to-zod@5.x` valide correctement un objet de test avec `zod@4.6.7`.
- Décision documentée sur le rôle de l'outil dans le pipeline final.

---

## Groupe 4 — Nettoyage code mort + dépendance `glob` inutilisée

**Type suggéré** : Task de nettoyage technique (chore)
**Risque** : Nul
**Effort** : XS
**Dépendances** : Aucune — peut être fait en premier, avant les 3 autres groupes

### Contexte
Deux fichiers morts identifiés, non référencés par aucun chemin d'exécution actuel :
- `scripts/entities/interfaceData.ts` (320 lignes, remplacé par `interfaceData-clean.ts`)
- `scripts/index/generate-class.ts` (jamais appelé, seul importeur du paquet `glob`)

`glob` (devDependency) ne sert donc à rien aujourd'hui : la résolution de motifs de fichiers réelle
passe par `fast-glob` dans `scripts/interface-parser.ts`.

### Tâches
1. Confirmer une dernière fois l'absence de référence (`grep -rn "interfaceData'" scripts/`,
   `grep -rn "generate-class" scripts/`).
2. Supprimer `scripts/entities/interfaceData.ts` et `scripts/index/generate-class.ts` — ou les
   déplacer vers `scripts/obsolet/` par cohérence avec le traitement déjà fait pour
   `generate-entities.ts`.
3. Retirer `"glob"` de `package.json` (devDependencies) et nettoyer le lockfile (`npm uninstall glob`).
4. Relancer `eslint .`, `tsc --noEmit`, `npm test`, `npm run build:full`, et les 4 commandes
   `generate*` pour confirmer l'absence de régression.

### Critères d'acceptation
- `npm ls glob` ne retourne plus rien.
- Toute la suite de validation (lint/tsc/tests/build/generate) reste verte.

---

## Groupe 5 — Brancher le build dual-format (CommonJS + ESM) déjà existant

**Type suggéré** : Feature (touche le paquet publié — impact externe sur les consommateurs tiers)
**Risque** : Faible techniquement (la pièce existe et fonctionne déjà), mais effet visible pour les
consommateurs du package une fois publié
**Effort** : S
**Dépendances** : Aucune technique, mais à faire **avant** la prochaine publication npm si on veut que
`require()` fonctionne vraiment pour des consommateurs CommonJS tiers

### Contexte
Le projet a déjà deux pipelines de build en parallèle :
- `build:full` (tsc + tsc-alias) → produit uniquement de l'ESM (`build/index.js`). C'est celui
  actuellement considéré comme « le » build.
- `build:tsup_pack_rim` (tsup, `tsup.config.ts` a déjà `format: ['cjs', 'esm']`) → produit **déjà** un
  vrai fichier CommonJS fonctionnel (`build/index.cjs` + `.d.cts`), testé et validé le 2025-12-12 avec
  un `require()` direct, sans dépendre du support `require(esm)` de Node.

**Le problème** : cette pièce existe mais n'est pas branchée :
1. `package.json` (racine) → `exports` pointe `"import"` **et** `"require"` vers le **même** fichier
   `./build/index.js` (l'ESM). Le `.cjs` produit par tsup est ignoré.
2. `scripts/generate-prod-package.cjs` (fabrique le `package.json` publié dans `build/`) ne connaît
   que `/build/index.js` dans sa logique de réécriture de chemins — même en buildant avec tsup, le
   `package.json` publié redirigerait quand même `require()` vers le fichier ESM.
3. Aucun hook `prepublishOnly`/`prepack` : le choix du build (`build:full` vs `build:tsup_pack_rim`)
   est actuellement manuel avant chaque `npm publish`, sans garde-fou.

### Tâches
1. Dans `package.json` racine, séparer les conditions d'`exports` par format :
   `"require"` → `./build/index.cjs` (+ `"types": "./build/index.d.cts"`),
   `"import"` → `./build/index.js` (+ `"types": "./build/index.d.ts"`).
2. Adapter `scripts/generate-prod-package.cjs` pour gérer `.cjs`/`.d.cts` dans sa réécriture des
   chemins d'`exports`, et corriger les champs `main`/`module`/`types` (lus par les anciens
   bundlers/outillages qui ignorent `exports`).
3. Décider officiellement : `build:tsup_pack_rim` devient-il LE build avant publication (remplaçant
   `build:full`), ou les deux coexistent-ils avec une convention claire ? Documenter le choix dans le
   README ou le CHANGELOG.
4. Ajouter un hook `prepublishOnly` qui lance le build choisi, pour éviter qu'une publication manuelle
   parte avec le mauvais build (ESM seul).
5. Test de validation : `require()` et `import` du package buildé, dans deux scripts de test séparés
   (CJS et ESM), avant toute publication réelle.

### Critères d'acceptation
- `require('@bedy90/riotentity')` fonctionne nativement (vrai CommonJS, pas de dépendance au
  `require(esm)` de Node) depuis un script CJS de test.
- `import` continue de fonctionner normalement (ESM).
- Le `package.json` publié dans `build/` reflète correctement les deux formats.

### Note liée
Reste pertinent même après ce groupe : l'écart `engines.node >=22.0.0` vs le besoin réel de
`>=22.12.0` pour `require(esm)` disparaît de facto si ce groupe est fait, puisque `require()` passera
par le vrai fichier `.cjs` et non plus par le mécanisme `require(esm)` sur le fichier ESM.

---

## Exclus de ce plan (décision explicite, voir analyse du 2025-12-11)

| Sujet | Raison de l'exclusion |
|---|---|
| `chalk` 4 → 6 | ESM-only depuis v5, casserait le pipeline `scripts/` (CommonJS). Aucun bénéfice fonctionnel (juste des logs colorés). |
| `typescript` 5.9 → 7.x | TS7 natif (Go) n'expose pas l'API de compilateur JS dont dépendent `ts-node`/`ts-jest`/`typescript-eslint`. Un paquet de compatibilité existe (`@typescript/typescript6`) mais impose un setup à deux paquets. Aucune vulnérabilité connue sur 5.9.x — le moteur de la montée est la performance, pas la sécurité. À réévaluer plus tard, écosystème encore jeune (sorti juillet 2026). |
| Migration ESM de `scripts/` | La librairie publiée (`src/`) est déjà 100% ESM ; `scripts/` est un outil de dev non publié, actuellement bloqué en CommonJS par un bug de compatibilité `ts-node`/Node 22 (pas un choix définitif). Solution de fond identifiée si besoin futur : remplacer `ts-node` par `tsx` dans `scripts/`. |

## Note annexe (hors scope dépendances)
`package.json` déclare `"engines": { "node": ">=22.0.0" }` mais le support `require(esm)` stable
n'arrive qu'en Node 22.12 — un consommateur tiers en CommonJS sur Node 22.0–22.11 échouerait malgré la
condition `"require"` dans `exports`. **Résolu par le Groupe 5** ci-dessus (le vrai `.cjs` élimine le
besoin de `require(esm)`) — ne reste à corriger séparément que si le Groupe 5 n'est pas fait.

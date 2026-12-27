# Scripts `package.json` — utilité et statut

Référence de tous les scripts npm du projet, classés par groupe (mêmes groupes que les
séparateurs `"== X =="` dans `package.json`). Chaque script a été testé manuellement le
2026-12-20 pour confirmer son état réel (voir colonne **Statut**).

> **Note** : ce fichier documente l'état constaté à une date donnée. Si un script change de
> comportement plus tard, ce tableau doit être mis à jour en conséquence — rien ici n'est généré
> automatiquement.

## Légende des statuts

- ✅ **OK** — fonctionne tel quel.
- ⚠️ **Stub** — s'exécute sans erreur mais ne fait pas (encore) ce que son nom suggère
  (fonctionnalité désactivée intentionnellement).
- ⚠️ **Interactif** — nécessite une interaction (menu, prompt) ; prévoir `--` + flags pour un
  usage non interactif (CI, script).
- ❌ **Cassé** — échoue.
- 🚫 **Destructif** — fonctionne, mais modifie l'environnement local de façon significative
  (`node_modules`, lockfile) ; à lancer consciemment, jamais testé « pour voir ».

---

## `== Run ==`

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `run:test` | `node --no-warnings --loader ts-node/esm -r tsconfig-paths/register src/manual_test.ts` | ✅ | Smoke-test manuel : importe la lib publiée (`src/index.ts`) et valide à la main quelques objets avec `Validators.AccountValidator`. Utile pour un test rapide à la main sans passer par `npm test` / Jest. `src/manual_test.ts` est explicitement exclu du build (`tsconfig.json` → `exclude`), donc jamais publié. |
| `test` | `cross-env NODE_OPTIONS=--experimental-vm-modules jest --coverage` | ✅ | Suite de tests Jest (19 tests). Le flag `--experimental-vm-modules` est nécessaire car le projet est ESM et Jest n'a pas encore de support ESM natif stable. |

## `== Generator ==`

Pipeline de génération de code, basé sur `ts-morph`, qui lit les interfaces de `src/interface/`
et produit des artefacts dans `generate/` (dossier gitignoré, jamais committé).

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `generate` | `ts-node -P tsconfig.scripts.json scripts/generate-entities-clean.ts` | ⚠️ (point d'entrée brut) | Lancé sans sous-commande, affiche juste `Invalid parameters`. Pas destiné à être appelé seul — sert de base à `generate:index` ci-dessous, qui lui passe `index` en argument. |
| `generate:index` | … `index` | ✅ | Génère les fichiers `index.ts` de chaque namespace sous `generate/interface/**` à partir des interfaces de `src/interface/`. |

> Les cases `schema`/`validator` de ce générateur maison (`ts-morph`), ainsi que les scripts npm
> `generate:schema`/`generate:validator`/`generate:all` qui les invoquaient, ont été **retirés** le
> 2026-12-24 (Groupe 6 de `documentation/plan/plan-generation-zod-2026-12-21.md`) : c'était du code mort, jamais
> terminé (`GenerateValidator`/`InterfaceData.validatorContent()` ne produisaient qu'un schéma vide,
> `static schema = z.object({})`). La génération des schémas Zod passe désormais entièrement par
> `generate:ts-to-zod`/`generate:zod` ci-dessous ; les wrappers `Validator` restent écrits à la main
> (décision actée, voir Groupe 4 tâche 3 du même plan).

## `== DEV ==`

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `npm:refreshLock` | `npm i --package-lock-only` | ✅ (non destructif, mais modifie `package-lock.json`) | Resynchronise `package-lock.json` avec `package.json` sans toucher à `node_modules`. À lancer après tout bump manuel de version ou édition manuelle de `package.json`, avant de committer — sinon `npm ci` (utilisé en CI) peut échouer sur une incohérence de lockfile. |
| `npm:unUsedPackage` | `npm prune` | 🚫 **Destructif** | Retire de `node_modules` les paquets qui ne sont plus listés dans `package.json`. Sûr en soi, mais modifie l'environnement local — pas testé ici pour ne pas perturber les autres vérifications de cette session. |
| `npm:cleanDevPackage` | `npm prune --production` | 🚫 **Destructif** | Retire **tous les `devDependencies`** de `node_modules` (simule un environnement de prod). ⚠️ Casse immédiatement `eslint`, `jest`, `ts-node`, `tsup`, etc. localement — à utiliser uniquement pour vérifier ce qui tourne réellement sans les devDependencies, puis relancer `npm install` ensuite. |
| `npm:checkDependecy` | `npx depcheck` | ✅ (mais bruyant) | Analyse statique des dépendances inutilisées/manquantes. **Attention aux faux positifs** : `depcheck` ne scanne pas correctement `scripts/` à cause de son `tsconfig` séparé — il signale `ts-morph`/`ts-jest`/`jest-junit`/`rimraf`/`cross-env`/`typescript-eslint` comme « inutilisés » alors qu'ils sont bien utilisés (CLI invoquées depuis les scripts npm, ou imports dans `scripts/`). En revanche, le signalement de `glob` comme inutilisé est **confirmé réel** (voir `documentation/plan/completed/plan-mise-a-jour-dependances-2025-12-11.md`, Groupe 4). |

## `== Eslint ==`

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `eslint` | `npx eslint .` | ✅ | Lint complet du repo. 0 erreur sur le code du projet lui-même ; les seules erreurs observées viennent du submodule `.shared-rules` (hors scope, jamais édité sans demande explicite). |
| `eslintFix` | `npx eslint . --fix` | (non testé — modifie les fichiers) | Applique les correctifs automatiques du lint. |

## `== 2025 ==` (publication / build)

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `publish_dry` | `npm publish --dry-run` | ✅ | Simule une publication npm depuis la racine du repo (utilise le `package.json` racine + son champ `files`). Montre le contenu exact du tarball sans rien publier. |
| `publish_build_dry` | `npm publish ./build --dry-run` | ✅ (nécessite un build préalable) | Simule une publication depuis `build/`, avec le `package.json` **généré** pour la prod (`build:package`) — plus proche de ce qui sera réellement publié. |
| `build:package` | `node scripts/generate-prod-package.cjs` | ✅ | Génère un `package.json` allégé/adapté dans `build/` (sans devDependencies, chemins réécrits), et copie `README.md`/`CHANGELOG.md` dans `build/`. Utilisé en fin de `build:full` et `build:tsup_pack_rim`. |
| `build:full` | `rimraf ./build && tsc && tsc-alias && npm run build:package` | ✅ | Ancien build « officiel », **plus utilisé par la CI** depuis le branchement du build dual-format (`.github/workflows/deploy package - prod.yml` / `alpha.yml` appellent `build:tsup_pack`, voir plus bas). Produit uniquement de l'**ESM** (`build/index.js`) — gardé comme référence locale historique. |

## `== TO TEST==`

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `build:tsc_rim` | `rimraf ./build && tsc && tsc-alias` | ✅ | Identique à `build:full` mais sans l'étape `build:package` finale (pas de `package.json` prod généré). Utile pour inspecter rapidement la sortie `tsc` seule. |
| `build:watch_dev` | `tsup --config tsup.config.ts --watch` | (non testé — mode watch interactif) | Rebuild automatique via `tsup` à chaque sauvegarde, pour le développement local. |

## `== 2025 build module ==`

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `build:tsup_pack` | `tsup --config tsup.config.ts` | ✅ | Build via `tsup`/esbuild. **C'est ce que la CI exécute réellement** (`deploy package - prod.yml` / `alpha.yml` → `npm run build:tsup_pack` puis `build:package`). Produit **CJS + ESM** (`build/index.cjs` et `build/index.js`) + déclarations `.d.ts`/`.d.cts`, contrairement à `build:full` qui ne produit que de l'ESM. |
| `build:tsup_pack_rim` | `rimraf ./build && tsup --config tsup.config.ts && npm run build:package` | ✅ | Même chose que `build:tsup_pack`, mais nettoie `build/` avant et génère le `package.json` prod après — à utiliser pour une build locale complète équivalente à ce que fait la CI. |

> **Résolu** (`documentation/plan/completed/plan-mise-a-jour-dependances-2025-12-11.md`, Groupe 5,
> livré via la PR #38) : le champ `exports` du `package.json` racine sépare désormais bien
> `"require"` (→ `build/index.cjs` + `.d.cts`) et `"import"` (→ `build/index.js` + `.d.ts`). Un
> consommateur tiers en `require()` profite donc d'un vrai CommonJS, indépendant du support
> `require(esm)` de Node.

## `== 2025 ts-to-zod ==`

| Script | Commande | Statut | Utilité |
|---|---|---|---|
| `generate:configFile` | `node scripts/generateJsonSchema.cjs` | ✅ | Régénère `ts-to-zod.config.cjs` **à la racine** (une entrée par interface réellement exportée par son barrel). Ce fichier est, lui, **versionné** (committé) — c'est l'ancien emplacement `scripts/ts-to-zod.config.cjs`, lui, qui reste gitignoré (obsolète, voir commit `a809492`). |
| `generate:ts-to-zod` | `npx ts-to-zod` | ⚠️ **Interactif** | Lance l'outil tiers `ts-to-zod` seul, sans la logique de `generate:zod` ci-dessous ; sans argument, affiche un menu de sélection de config (bloquant). Utile pour un essai ponctuel sur une seule entrée (`npx ts-to-zod --config=<Nom>`), mais **pas** la commande à utiliser pour régénérer l'ensemble — voir `generate:zod`. |
| `generate:ts-to-zod_conf` | `cd scripts && npx ts-to-zod && cd..` | ⚠️ **Interactif** + non portable | Identique au précédent mais exécuté depuis `scripts/` (pertinent si l'outil cherche sa config dans le répertoire courant). La syntaxe `cd..` (sans espace) fonctionne sous `cmd.exe` (shell par défaut de npm sur Windows) mais **casserait sous un shell POSIX** (Linux/macOS/CI Ubuntu) — non utilisé en CI actuellement, donc sans impact aujourd'hui, mais à corriger (`cd ..`) si ce script devait un jour tourner ailleurs que sur un poste Windows. |
| `generate:zod` | `node scripts/generate-zod.cjs` | ✅ **Pipeline retenu** | Point d'entrée réel pour régénérer les schémas sous `generate/schema/**` (hors `src/`, à titre de vérification secondaire — le schéma à la main sous `src/schema/**` reste la source de vérité, voir `documentation/plan/plan-generation-zod-2026-12-21.md`). Lance `ts-to-zod --all --skipValidation` (1ʳᵉ passe, car l'étape de validation de l'outil ne peut tourner qu'une fois tous les fichiers de sortie déjà sur disque), puis valide individuellement chaque entrée sauf celles marquées `skipValidation: true` dans `ts-to-zod.config.cjs` (limitation connue de `ts-to-zod` sur les types importés d'un autre fichier, ex. une énumération `Declarations.X` utilisée dans une interface — voir le plan). Remplace définitivement le générateur maison `ts-morph` (cases `schema`/`validator`, retirées comme code mort le 2026-12-24, voir Groupe 6 du même plan). |

---

## Scripts absents de ce tableau

`refreshLock`, `unUsedPackage` et `cleanDevPackage` sont volontairement non automatisés (pas de
hook `postinstall`/`prepublishOnly` qui les appelle) — ce sont des commandes à lancer à la main,
consciemment, par un contributeur.

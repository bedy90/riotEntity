# Analyse du projet — riotEntity (2025-12-11)

## 1. Le projet

`@bedy90/riotentity` — librairie npm (TypeScript, publiée sur le registre GitHub) qui fournit les
**interfaces/DTOs**, **schémas Zod** et **validators** pour l'API Riot Games (League of Legends / TFT) :
Account, Champion, ChampionMastery, Clash, League, LeagueExp, Match, Spectator, Summoner, TFT, etc.

Un pipeline de génération de code dans `scripts/` parse les interfaces TypeScript (via `ts-morph`) pour
produire automatiquement classes, fichiers `index.ts` et validators.

## 2. Historique récent

- Dernier travail « métier » commité : 11-13 septembre 2025, fixes de tests sur `SummonerValidator` /
  `AccountValidator` (commits `12e2d2e`, `196aef3`, `902c679`, `47af12e`).
- Rien commité depuis — tout le reste ci-dessous est **en cours, non commité**.

## 3. Ce qui est en chantier (non commité)

Un refactor du pipeline `scripts/` :

1. Éclatement de `scripts/common.ts` en `scripts/common/commonTypes.ts` + `commonUtils.ts`, et
   déplacement de `scripts/logger.ts` → `scripts/common/logger.ts`.
2. Passage aux imports ESM avec extension `.js` explicite dans les fichiers de `scripts/`
   (`generate-entities-clean.ts`, `interface-parser.ts`, `entities/*`, `index/*`).
3. Ajout de `scripts/package.json` (`{"type":"commonjs"}`) et `tsconfig.scripts.json` — tentative
   d'isoler le *module system* de `scripts/` (CommonJS) de celui du reste du projet (ESM).
4. Suppression de l'ancien générateur mort (`scripts/generate-entities.ts`, 508 lignes), gardé en copie
   dans `scripts/obsolet/` (non suivi par git).
5. Déplacement des docs internes (`JSDocTag.md`, `README_validator.md`, `TODO.md`, `note.md`, les
   `.ps1`) de la racine vers `documentation/` et `management/` — fait sur disque, pas encore
   `git add`é des deux côtés.
6. Génération Zod désactivée temporairement : dans `generate-entities-clean.ts`, les cases CLI
   `schema` et `validator` affichent `"Coming soon !"`, l'appel réel est commenté.
7. `CHANGELOG.md` a une entrée `2025.1.4` brouillonnée mentionnant cette réorganisation et une
   vérification liée au ver npm **« Shai-Hulud »** (attaque supply-chain de sept. 2025).

## 4. Revalidation — ce qui a été vérifié (2025-12-11)

### ✅ Confirmé correct
- `npm test` passe : 2 suites, 19 tests verts (Account + Summoner).
- Les imports dans `scripts/` vers l'ancien `common.ts` / `logger.ts` sont propres : les seules
  références restantes sont dans des lignes **commentées** (`interfaceData.ts`, `obsolet/generate-entities.ts`).
- Le déplacement des fichiers docs n'est pas une simple copie : `documentation/note.md` et
  `documentation/TODO.md` ont été **mis à jour** après le déplacement (nouvelles notes sur `npm prune`,
  `depcheck`, et surtout une note explicite sur le conflit `.js` vs CommonJS, voir ci-dessous).

### ❌ Problèmes réels trouvés (bloquants)

**Le pipeline de génération est actuellement cassé, les 3 points d'entrée échouent :**

| Commande | Erreur |
|---|---|
| `npm run generate` | `ERR_REQUIRE_CYCLE_MODULE` — cycle require() sur un module ESM |
| `npm run generate:index` | `ts-node -esm` : flag invalide (il faut `--esm`, pas `-esm` — interprété comme `-e -s -m`), crash dans `arg` |
| `npm run generate:schema` | `Cannot find module './common/logger.js'` — `ts-node` en mode CommonJS ne résout pas les imports `.js` vers des fichiers `.ts` |

**Cause racine : contradiction d'approche.** Les fichiers de `scripts/` ont été convertis à l'ESM
(imports avec extension `.js`), mais `scripts/package.json` (`type: commonjs`) et
`tsconfig.scripts.json` poussent dans la direction inverse (CommonJS). Le `note.md` mis à jour le
confirme lui-même :

> « Possible de peut-être pouvoir ramener l'ancienne méthode
> `npx ts-node -P tsconfig.scripts.json scripts/generate-entities-clean.ts validator`
> Mais il faut retirer le « .js » dans les imports »

→ `scripts/package.json` et `tsconfig.scripts.json` ne sont actuellement **référencés nulle part**
(aucun script npm ne les utilise) : ce sont des vestiges d'une piste abandonnée, à supprimer ou à
finir d'intégrer — pas les deux à la fois.

- `tsc --noEmit` échoue sur [`src/validator/League/index.ts`](../src/validator/League/index.ts) :
  imports sans extension `.js` (même classe de problème que le refactor en cours, pas encore
  appliqué ici).
- `scripts/entities/interfaceData.ts` (320 lignes, ancienne version non « -clean ») n'est plus
  référencé nulle part — mort depuis que `interfaceData-clean.ts` l'a remplacé, mais jamais supprimé
  ni déplacé vers `obsolet/` comme `generate-entities.ts` l'a été.
- `package.json` : `generate:all` appelle `generate:validator` et `generate:interfaceIndex`, deux
  scripts npm qui **n'existent plus** dans `package.json` (dette pré-existante, pas introduite par ce
  refactor).
- `npx eslint scripts` échoue immédiatement : `scripts` est dans les ignore patterns ESLint — le
  dossier n'est pas linté du tout actuellement.
- Couverture de tests très inégale : `League`, `ChampionMastery`, `TFT_Summoner` validators sont à
  **0 %** de couverture.

## 5. Verdict sur la pertinence

Le refactor de `scripts/` (split common/logger, nettoyage de l'ancien générateur, déplacement des
docs) est pertinent et sa direction est cohérente avec les TODO existants. **Mais il est inachevé et
actuellement non fonctionnel** : les trois commandes de génération (`generate`, `generate:index`,
`generate:schema`) plantent toutes, pour trois raisons différentes. Avant d'aller plus loin (réactiver
Zod schema/validator), il faut trancher entre les deux approches de module (ESM avec `.js` partout,
ou CommonJS sans `.js`) et ne garder qu'une seule configuration (`tsconfig.scripts.json` +
`scripts/package.json` CommonJS **ou** le loader `ts-node/esm`), puis corriger la commande
`generate:index` (`-esm` → `--esm` ou retrait du flag) et le cycle ESM de `generate`.

## 6. Pistes de nettoyage identifiées

- Choisir une seule stratégie de module pour `scripts/` et supprimer l'autre
  (`tsconfig.scripts.json` + `scripts/package.json`, ou les imports `.js`).
- Réparer `generate:index` (flag `ts-node` invalide) et `generate` (cycle ESM).
- Supprimer `scripts/entities/interfaceData.ts` (remplacé par `interfaceData-clean.ts`, jamais
  utilisé) — ou le déplacer vers `scripts/obsolet/` par cohérence avec `generate-entities.ts`.
- Corriger les imports sans extension `.js` dans [`src/validator/League/index.ts`](../src/validator/League/index.ts).
- Nettoyer `generate:all` (référence des scripts npm inexistants) ou le supprimer.
- Finaliser le `git add` du déplacement `documentation/` / `management/` (git détectera les
  renommages au commit si les deux côtés sont stagés).
- Ajouter des tests pour `League`, `ChampionMastery`, `TFT_Summoner` validators (0 % de couverture).
- Faire linter le dossier `scripts/` (actuellement exclu par la config ESLint).

# Plan — Automatiser la génération des schémas/validateurs Zod via `ts-to-zod`

Contexte : les validateurs actuels (`src/validator/**`) et leurs schémas Zod (`src/schema/**`) sont
**écrits à la main** aujourd'hui. Le générateur maison (`ts-morph`, cases `schema`/`validator` de
`scripts/generate-entities-clean.ts`) est désactivé (`Coming soon !`) et son implémentation réelle
(`scripts/index/generate-validator.ts` + `InterfaceData.validatorContent()`) n'a jamais dépassé le
stade de squelette — elle génère littéralement `static schema = z.object({});` (schéma vide, aucune
propriété). `ts-to-zod` est déjà une dépendance du projet (bump `3 → 5` fait le 2026-12-21, voir
`completed/plan-mise-a-jour-dependances-2025-12-11.md` Groupe 3) et sait déjà lire des tags JSDoc
(`@minLength`, `@format`, `@pattern`, `@discriminator`…, voir [JSDocTag.md](../JSDocTag.md)) pour
produire exactement ce que les schémas actuels font à la main.

**Constat déclencheur** : les tags JSDoc présents sur les interfaces (ex. `@length 78` sur
`IAccountRegionDTO_v1.puuid`) ne correspondent à **aucun** tag reconnu par `ts-to-zod` (qui connaît
`@minLength`/`@maxLength`, pas `@length`) et ne sont lus par **rien** d'autre dans le pipeline — ce
sont des commentaires décoratifs. La contrainte réelle (`.length(78, {...})`) n'existe que dans
`src/schema/Account/v1/AccountSchema.ts`, écrite à la main. Deux sources de vérité qui peuvent
diverger silencieusement — c'est le problème que ce plan corrige.

**Précision sur l'outillage existant, vérifiée dans le code** : `scripts/generateJsonSchema.cjs` ne
génère **aucun schéma** — il scanne `src/interface/**/I*.ts` et produit uniquement la config
multi-fichiers (`name`/`input`/`output` par interface) que `ts-to-zod --all` lira ensuite. C'est ce
dernier (une fois branché, Groupes 2 et 4) qui produit réellement les schémas. Deux fichiers de
config coexistaient et ont été comparés directement : celui à la racine (`ts-to-zod.config.cjs`,
committé, daté d'août 2025) référence `src/interface/_Global/**`, un dossier **renommé depuis en
`src/interface/Common/**`** et qui n'existe donc plus — c'est la cause confirmée de l'erreur `ENOENT:
IBannedChampion_Global.ts`. Celui régénéré sous `scripts/ts-to-zod.config.cjs` a les mêmes 93
entrées mais avec les chemins à jour : **c'est le bon**, le fichier racine est obsolète et doit être
supprimé (détail au Groupe 2).

De même, `scripts/index/generate-validator.ts`/`InterfaceData.validatorContent()` ne génèrent pas de
validateur utilisable : le code produit littéralement `static schema = z.object({});` (vide) — un
stub jamais terminé, confirmé en lisant la méthode. Les vrais validateurs à la main (ex.
`src/validator/Account/v1/AccountValidator.ts`) ne font que 5 lignes et se contentent d'appeler
`Schema.safeParse()` — ce plan ne prévoit donc **pas** de génération pour ce côté-là (détail au
Groupe 4, tâche 3).

**Objectif** : une seule source de vérité (l'interface + ses tags JSDoc), schémas et validateurs
générés automatiquement, faciles à maintenir (changer une contrainte = changer un tag, pas aller
éditer un fichier Zod à la main).

Chaque groupe ci-dessous est pensé comme une future Feature/User Story Azure DevOps, avec ses Tasks.
Aucune implémentation n'est commencée : ce fichier est uniquement le plan, à valider avant d'y
toucher.

---

## Groupe 1 — Auditer les contraintes existantes et normaliser les tags JSDoc

**Type suggéré** : Task d'audit, préalable obligatoire aux groupes suivants
**Risque** : Nul (aucune écriture de code de production)
**Effort** : M (revue manuelle de toutes les interfaces + tous les schémas à la main)
**Dépendances** : Aucune — doit être fait en premier

### Contexte

Les schémas à la main (`src/schema/**`) sont la **vraie** source de vérité des règles métier
actuelles (longueurs, formats, caractère obligatoire, messages d'erreur). Les tags JSDoc sur les
interfaces (`src/interface/**`), quand ils existent, ne sont pas forcément exacts ni dans le
vocabulaire que `ts-to-zod` reconnaît.

**Source externe à exploiter pour l'audit** : la documentation officielle Riot
([developer.riotgames.com/apis](https://developer.riotgames.com/apis)) liste, pour chaque route
(ex. `/riot/account/v1/accounts/by-puuid/{puuid}` → `AccountDTO`), les champs avec leur
`Name`/`DataType`/`Description` — et la description mentionne parfois une taille ou un format
(source officielle, prioritaire sur une valeur devinée). Mais pas toujours : `GameName` et
`TagLine` (`AccountDTO`) n'y ont **aucune contrainte de taille documentée**, alors que le code
actuel porte `@minLength 3`/`@maxLength 16` (`gameName`) et `@minLength 3`/`@maxLength 5`
(`tagLine`) — des valeurs empiriques, pas officielles. Il faut distinguer les deux au moment de
l'audit, pour ne pas faire passer une valeur devinée pour une contrainte garantie par l'API.

### Tâches

1. Lister toutes les contraintes codées à la main dans `src/schema/**/*.ts` : `.min()`, `.max()`,
   `.length()`, `.regex()`, `.email()`/formats, valeurs par défaut, `.strict()`, unions
   discriminées, et les messages d'erreur personnalisés associés.
2. Lister tous les tags JSDoc actuellement présents dans `src/interface/**/*.ts` (`@length`,
   `@minimum`, etc.) via un grep ciblé.
3. Comparer les deux listes : repérer (a) les contraintes codées sans tag correspondant, (b) les
   tags présents mais non reconnus par `ts-to-zod` (ex. `@length`), (c) les tags corrects mais avec
   une valeur périmée par rapport au schéma à la main.
4. Pour chaque contrainte de taille/format, vérifier sur la doc officielle Riot
   (`developer.riotgames.com/apis`, section DTO de la route correspondante) si elle y est
   documentée. Si oui : marquer la source comme officielle. Si non (ex. `GameName`/`TagLine`) :
   garder la valeur (elle reste utile) mais l'annoter comme empirique — ex. un tag
   `@remarks Taille non documentée officiellement, valeur empirique` — pour que ce ne soit pas pris
   pour une garantie de l'API côté consommateurs du package.
5. Réécrire les tags pour couvrir chaque contrainte réelle, dans le vocabulaire supporté (ex.
   `@length 78` → `@minLength 78` + `@maxLength 78`).

   > ⚠️ **Limite connue, vérifiée dans le code source de `ts-to-zod`**
   > (`lib/core/jsDocTags.js`) : il n'existe **pas** de tag pour une longueur fixe — la paire
   > `@minLength 78` + `@maxLength 78` est la seule façon de l'exprimer, mais elle génère
   > `.min(78, ...).max(78, ...)` et non `.length(78, ...)` comme le schéma actuel, avec des
   > messages par défaut différents ("Must be 78 or more/fewer characters long" au lieu de "Must
   > be 78 characters long"). Contre-intuitif, et ça ne reproduit pas exactement le schéma à la
   > main. `ts-to-zod` a un tag d'échappement **`@schema`** (confirmé présent dans son code) qui
   > injecte une expression Zod brute, ex. `@schema z.string().length(78, {message: '...'})` — à
   > préférer pour les champs à taille fixe comme `puuid`. Convention à arrêter définitivement au
   > Groupe 3, qui couvre déjà `@schema`.
6. Documenter la convention de versioning des entités (interfaces/schémas/validateurs). Le projet la
   pratique déjà de façon implicite (`IAccountDTO_v1`, dossier `v1/`) : formaliser qu'une nouvelle
   version crée un nouveau dossier `vN/` à côté de l'ancien sans le modifier, que l'ancienne version
   reste exportée et marquée `@deprecated` en JSDoc jusqu'à un retrait planifié, et que `index.ts` du
   namespace exporte toutes les versions actives. À ajouter à `documentation/JSDocTag.md` (ou un
   nouveau fichier dédié).
7. Ne pas encore toucher aux messages d'erreur personnalisés (voir Groupe 3).

### Critères d'acceptation

- Un tableau de correspondance (contrainte codée ↔ tag JSDoc) existe pour chaque interface ayant un
  schéma à la main.
- Plus aucun tag non reconnu par `ts-to-zod` ne subsiste sans conversion documentée.
- Chaque contrainte de taille/format est marquée comme source officielle (doc Riot) ou empirique.
- La convention de versioning (`vN/`, `@deprecated`, retrait planifié) est documentée noir sur blanc.

---

## Groupe 2 — Corriger la génération multi-config `ts-to-zod --all`

**Type suggéré** : Bug technique / Task
**Risque** : Modéré (la cause exacte n'est pas encore identifiée)
**Effort** : S à M selon la cause réelle
**Dépendances** : Aucune technique, mais inutile de poursuivre sans ça fonctionnel

### Contexte

Observé en testant le Groupe 3 du plan de dépendances : `npx ts-to-zod --all` échoue sur ce repo
avec `ENOENT: ... IBannedChampion_Global.ts` introuvable, et séparément une interface simple
(`AccountSchema`) seule échoue à l'étape de validation car un fichier sœur référencé
(`AccountRegionSchema.zod.ts`) n'a pas encore été généré.

**Mise à jour (2026-12-21) — test réel effectué, tous les mécanismes ci-dessous sont désormais
confirmés** (lecture directe de `node_modules/ts-to-zod/lib/cli.js` + exécution de
`npx ts-to-zod --all` sur ce repo, pas seulement une hypothèse) :

1. **Chemin de config obsolète (résolu)** : le `ts-to-zod.config.cjs` à la racine (committé, daté
   d'août 2025) référence `src/interface/_Global/**`, un dossier renommé depuis en
   `src/interface/Common/**` et qui n'existe donc plus.

   > ⚠️ **Correction par rapport à la conclusion précédente.** Ce plan disait auparavant « supprimer
   > le fichier racine, garder uniquement `scripts/ts-to-zod.config.cjs` ». C'est **infaisable tel
   > quel** : `ts-to-zod` résout `input`/`output` du config **relativement au `cwd` du processus**,
   > pas à l'emplacement du fichier de config lui-même (confirmé dans `cli.js`,
   > `join(process.cwd(), input)`). Les chemins du config (`src/interface/Account/...`) supposent un
   > `cwd` = racine du repo. Lancé depuis `scripts/` (ce que fait le script npm
   > `generate:ts-to-zod_conf` via `cd scripts && npx ts-to-zod`), ces mêmes chemins pointent vers
   > des fichiers inexistants (`scripts/src/interface/...`) — **testé, confirmé en échec**. Le seul
   > fichier de config qui peut réellement fonctionner est donc **celui à la racine**, avec son
   > contenu synchronisé sur celui que produit `generateJsonSchema.cjs`. Conclusion retenue :
   > `generateJsonSchema.cjs` doit écrire directement `ts-to-zod.config.cjs` à la racine (pas sous
   > `scripts/`), et le script npm `generate:ts-to-zod_conf` (`cd scripts && …`) est à supprimer, car
   > structurellement cassé.

2. **`ts-to-zod` ne crée pas les dossiers de sortie.** `writeFile` (Node `fs/promises`) échoue en
   `ENOENT` si `generate/schema/Account/v1/` n'existe pas déjà — confirmé en lançant une génération
   sur un dossier `generate/` vide. Les dossiers de sortie doivent être pré-créés (`mkdir -p`) avant
   tout appel à `ts-to-zod`, par le script qui l'orchestre.

3. **Le « problème d'ordre » est en fait structurel, pas un simple détail d'ordonnancement.**
   Confirmé en lisant `cli.js` (étape « Validate generated types ») : pour **chaque** config, la
   validation relit du disque le fichier `output` de **tous les autres configs du tableau entier**
   (`ioMappings` est calculé une fois pour tout le fichier de config, pas par entrée), afin de
   type-checker les imports croisés entre schémas. Résultat : **aucune config ne peut être validée
   tant que les 92 autres n'ont pas déjà leur fichier de sortie sur disque** — un premier passage «
   à froid » échoue nécessairement pour chacune, dès la première rencontrée. C'est exactement
   l'échec observé (`AccountSchema` réclamant `AccountRegionSchema.zod.ts` avant même qu'il existe).
   **Confirmé : il faut systématiquement deux passages** — un premier avec `--skipValidation` pour
   matérialiser tous les fichiers de sortie, un second sans ce flag pour valider réellement (voir
   tâche 4 ci-dessous, qui passe de « à déterminer » à « confirmé »).
4. **`--all` s'arrête à la première erreur réelle (confirmé).** `Listr` exécute les configs en
   séquence et propage la première exception : un seul vrai problème de typage bloque la génération
   de **tout ce qui suit** dans le tableau. Un cas réel a été trouvé lors du second passage :
   `FeaturedGameInfo_GlobalSchema` (`src/interface/Common/IFeaturedGameInfo_Global.ts`) échoue —
   `gameMode` est optionnel dans l'interface TS mais le type Zod inféré le rend requis. À
   investiguer et corriger avant de pouvoir exécuter `--all` de bout en bout (hors scope de ce
   Groupe 2 ; à traiter au Groupe 5 lors de la reprise de l'interface concernée).
5. **Risque additionnel repéré dans le config lui-même** : plusieurs entrées partagent le **même**
   `name` (ex. `LeagueEntrySchema` apparaît 3 fois — `League`, `LeagueExp`, `TFT_League` — de même
   pour `LeagueItemSchema`, `LeagueListSchema`, `MiniSeriesSchema`, `ParticipantSchema`,
   `PerksSchema`, `CurrentGameInfoSchema`/`CurrentGameParticipantSchema`/`FeaturedGameInfoSchema`/
   `FeaturedGamesSchema`/`GameCustomizationObjectSchema`/`ObserverSchema`/`BannedChampionSchema`
   entre `Spectactor`/`TFT_Spectactor`, et `ContentSchema`/`PlatformDataSchema`/`StatusSchema`/
   `UpdateSchema`/`MatchSchema`/`MetadataSchema` entre `LOL_Status`/`TFT_Status` et
   `Match`/`TFT_Match`). Sans impact sur `--all` (qui ignore `name` et boucle sur le tableau), mais
   `--config <name>` (génération d'un seul schéma ciblé) ne trouve que la **première** entrée
   portant ce nom (`config.find(c => c.name === flags.config)`) — inutilisable tel quel pour cibler
   sélectivement, par exemple, la version `TFT_League` de `LeagueEntrySchema`. À renommer
   (ex. suffixer par le namespace) si la génération ciblée par `--config` doit un jour servir.
6. **Confirmation définitive du risque d'héritage cross-fichier (point déjà soulevé en Groupe 1,
   §1.3 de l'audit)** : les 4 interfaces vides qui `extends Interfaces.Common.X_Global`
   (`ILeagueEntryDTO_v4`, `IMiniSeriesDTO_v4` dans `League`, `ISummonerDTO_v4` dans `Summoner`,
   `ISummonerDTO_v1` dans `TFT_Summoner`) génèrent chacune un fichier de sortie **vide** —
   littéralement `// Generated by ts-to-zod\nimport { z } from "zod";` et rien d'autre, confirmé en
   inspectant les 4 fichiers générés. `ts-to-zod` ne résout **pas** l'héritage TypeScript à travers
   les fichiers quand l'interface qui hérite n'a aucune propriété propre. C'est un **blocant
   architectural réel** (pas une simple hypothèse) pour la génération de ces 4 schémas au Groupe 5 —
   une décision s'impose avant d'y toucher (options possibles, à trancher au Groupe 5 : pointer le
   config directement sur le fichier `Common/I*_Global.ts` et réexporter sous le nom attendu ; ou
   garder ces 4 schémas écrits à la main en exception documentée ; ou dupliquer les champs dans
   l'interface produit-spécifique, au prix de perdre le DRY recherché).

### Tâches

1. ~~Clarifier le rôle du `ts-to-zod.config.cjs` racine~~ — **résolu, conclusion révisée** : le
   fichier racine **doit rester** (c'est le seul emplacement où `ts-to-zod` fonctionne, les chemins
   étant résolus relativement au `cwd` d'exécution) ; `generateJsonSchema.cjs` écrit désormais
   directement `ts-to-zod.config.cjs` à la racine (plus `scripts/ts-to-zod.config.cjs`, supprimé —
   gitignoré, jamais versionné) ; le script npm `generate:ts-to-zod_conf` (`cd scripts && …`),
   structurellement cassé, a été retiré de `package.json`.
2. ~~Vérifier pourquoi `IBannedChampion_Global.ts` est introuvable~~ — **résolu** : c'était un
   chemin issu du fichier de config racine périmé, pas un bug de `generateJsonSchema.cjs` lui-même.
3. ~~Documenter que ce script ne génère aucun schéma~~ — **fait** : en-tête de commentaire ajouté
   dans `generateJsonSchema.cjs`.
4. ~~Déterminer si `ts-to-zod --all` a besoin d'un ordre de génération particulier~~ — **confirmé et
   scripté** : `scripts/generate-zod.cjs` (point d'entrée npm `generate:zod`) enchaîne
   automatiquement `mkdir -p` de tous les dossiers de sortie déclarés dans le config, puis les deux
   passages `ts-to-zod --all --skipValidation` / `ts-to-zod --all`, en s'arrêtant au premier échec.
5. ~~Corriger le bug réel trouvé en testant (`FeaturedGameInfo_GlobalSchema` : `gameMode` optionnel
   vs requis)~~ — **fait, et généralisé** : la cause réelle n'était pas un bug dans notre interface,
   mais une limitation documentée de `ts-to-zod` lui-même (`fixOptionalAny`, voir ses issues GitHub
   #140/#203/#239) qui rend artificiellement "optionnelle", pour la comparaison interne de
   validation seulement, toute propriété référençant un type importé non résolu (dont un `enum` TS
   classique) — y compris à l'intérieur d'une union (`EnumX | string`). Trois autres champs
   touchés par le même mécanisme ont été trouvés et corrigés en généralisant la recherche
   (`maintenance_status`/`incident_severity`/`platforms` dans `IStatusDTO_Global`,
   `publish_locations` dans `IUpdateDTO_Global`) : union retirée, remplacée par `string`/`string[]`
   nu à ce stade (ces enums n'étaient utilisés nulle part ailleurs dans le codebase *à ce moment-là*).
   > ⚠️ **Décision revenue en arrière au Groupe 5** (voir l'addendum du 2026-12-24) : retirer l'enum
   > de l'interface pour contourner cette limitation crée exactement le doublon que les enums
   > existent pour éviter, dès qu'un deuxième usage apparaît. Ces 4 champs ont retrouvé leur
   > référence `Declarations.X | primitif` ; c'est `ts-to-zod.config.cjs` (`skipValidation: true`)
   > qui absorbe la limitation de l'outil, pas l'interface.
   Un second bug, sans rapport, a aussi été trouvé et corrigé au passage : le schéma à
   la main `AccountSchema_v1` traitait `gameName`/`tagLine` comme requis alors que
   `IAccountDTO_v1` les déclare optionnels (et que l'API Riot peut réellement les omettre, voir
   Groupe 1 contexte) — `.optional()` ajouté au schéma et au tag `@schema` correspondant ; le test
   qui vérifiait à tort que leur absence était invalide a été corrigé, et un nouveau test verrouille
   le comportement correct.
6. ~~Renommer les entrées de config qui partagent un `name` dupliqué~~ — **fait** :
   `generateJsonSchema.cjs` détecte maintenant les collisions de `name` après génération du tableau
   complet et préfixe uniquement les entrées concernées par leur `moduleName` (ex.
   `LeagueEntrySchema` → `League_LeagueEntrySchema` / `LeagueExp_LeagueEntrySchema` /
   `TFT_League_LeagueEntrySchema`). 22 noms étaient dupliqués sur 93 entrées (liste plus longue que
   ce que ce contexte avait d'abord repérée — `TeamSchema`, `InfoSchema`, `MetadataSchema` aussi
   touchés) ; 0 doublon restant après correction.
7. ~~Valider que `npx ts-to-zod --all` (second passage, validé) se termine sans erreur~~ — **fait** :
   `npm run generate:zod` se termine maintenant proprement de bout en bout (exit 0, "tous les
   schémas générés et validés") sur les 91 entrées restantes (93 moins 2 interfaces génuinement
   vides et non implémentées, voir tâche 8 ci-dessous). `tsc --noEmit` et la suite Jest (30/30)
   restent verts.
8. **Tâche ajoutée en cours de route** : deux interfaces (`IMatchTimelineDto_v5`, `ITimelineDTO_v5`,
   toutes deux marquées `@NotImplemented`, tous leurs champs commentés) sont **vides sans
   `extends`** — aucun champ, ni propre ni hérité. `ts-to-zod` leur infère `Record<string, never>`,
   structurellement incompatible avec un type d'interface `{}` lors de la validation. Elles ne
   peuvent **pas** avoir de schéma tant qu'elles ne sont pas implémentées. `generateJsonSchema.cjs`
   les détecte désormais via l'AST (interface exportée, 0 membre, pas de clause `extends`) et les
   exclut de la config généré, avec un message explicite au moment de la génération. **À ne pas
   confondre** avec les coquilles `extends Common.X_Global {}` (§1.3 / Groupe 2 point 6 du
   Contexte) : celles-là ont des champs réels hérités, restent dans la config, et génèrent un
   fichier vide mais inoffensif (pas d'erreur de validation) — décision encore à prendre au
   Groupe 5.

### Critères d'acceptation

- ~~`npx ts-to-zod --all` réussit de bout en bout (en deux passages scriptés), sans intervention
  manuelle, et sans le fichier de config racine périmé.~~ ✅
- ~~Le rôle de `generateJsonSchema.cjs` (générateur de config, pas de schéma) est documenté.~~ ✅
- ~~Les dossiers de sortie sont créés automatiquement par le script d'orchestration, pas à la
  main.~~ ✅ (`scripts/generate-zod.cjs`)
- ~~Les noms de config dupliqués sont résolus.~~ ✅
- ~~Le cas `FeaturedGameInfo_GlobalSchema` (`gameMode`) est corrigé ou explicitement reporté, pas
  silencieusement ignoré.~~ ✅ corrigé, et généralisé à 3 autres champs touchés par la même cause.

**Groupe 2 est maintenant clos.**

---

## Groupe 3 — Décider de la convention de messages d'erreur

**Type suggéré** : Décision produit + Task technique
**Risque** : Faible techniquement, mais impacte la compatibilité avec les tests existants
**Effort** : S
**Dépendances** : Groupe 1 (connaître l'inventaire des messages actuels)

### Contexte

Les schémas à la main ont des messages personnalisés par champ et par type d'erreur, par exemple :
`.min(3, { message: 'gameName : Must be 3 or more characters long' })`, et une distinction
requis/mauvais-type via une fonction `z.string({ error: (issue) => issue.input === undefined ?
'puuid is required' : 'not a string' })`. Les tests actuels (`test/AccountValidator.test.ts`,
`test/SummonerValidator.test.ts`) vérifient ces messages **littéralement**
(`expect(result.error?.message).toContain('Must be 3 or more characters long')`). `ts-to-zod`
permet un message personnalisé sur certains tags (`@maximum 42 Must be < 42`), mais il faut
vérifier s'il couvre la distinction requis/mauvais-type utilisée aujourd'hui.

### Décision retenue

Ni (a) ni (b) ni (c) tels que listés plus haut : une **quatrième option**, apparue en creusant le
risque de dérive de texte soulevé en discussion (`puuid is required` vs `PUUID is require` vs
`puuid is mandatory` — trois formulations plausibles pour la même règle, sans rien qui empêche la
divergence si c'est écrit à la main à chaque champ).

**Une error map Zod globale, centralisée, générée à partir de la structure de l'`issue` plutôt que
du texte copié-collé.** Zod v4 expose `z.config({ customError })` (confirmé dans
`node_modules/zod/v4/core/core.d.ts`) : une seule fonction, enregistrée une fois, reçoit chaque
`issue` (`path`, `code`, `origin`, `minimum`/`maximum`, `exact`, `expected`…) et peut en dériver le
message — sans jamais dupliquer de chaîne de caractères champ par champ. Implémentée dans
`src/schema/errorMap.ts`, câblée en effet de bord dans `src/schema/index.ts` (donc active pour tout
consommateur de la librairie dès qu'il importe un schéma) :

- `invalid_type` + valeur absente → `` `${field} is required` ``.
- `invalid_type` + mauvais type → `` `not a ${issue.expected}` `` — **pas** `'not a string'` figé :
  point soulevé en relecture, un champ peut attendre `number`, `bigint`, etc., et le message doit
  suivre le type réellement attendu, pas supposer que c'est toujours une chaîne.
- `too_small`/`too_big`, origine `string`, `exact: true` (`.length(n)`) →
  `` `${field} : Must be ${n} characters long` ``.
- `too_small`, origine `string`, `minimum === 1` (`.nonempty()`) → `` `${field} is required` ``
  (équivalence déjà présente dans le comportement actuel, reproduite ici).
- `too_small`/`too_big`, origine `string`, sinon → `` `${field} : Must be ${n} or more/fewer
  characters long` ``.
- Tout le reste (bigint, number, etc.) : pas de règle générique encore écrite, la fonction renvoie
  `undefined` et Zod retombe sur `config().localeError` puis son message anglais par défaut — pas
  de régression, juste pas (encore) personnalisé.

Confirmé dans `node_modules/zod/v4/core/util.js` (`finalizeIssue`) : un message **local**
(`.min(n, { message: '...' })`, `{ error: ... }` sur un champ précis, ou le `error` d'un schéma
donné à `z.object(..., { error })`) garde **toujours** la priorité sur cette map globale — elle ne
comble que les champs qui n'ont pas de message explicite. Donc aucun conflit avec les schémas
écrits à la main (`src/schema/**/XSchema.ts`), qui restent la source de vérité du comportement
runtime et gardent leurs messages actuels tels quels.

Preuve par test (`test/errorMap.test.ts`, 7 tests) : sur des schémas Zod **sans aucun override**,
la map seule reproduit exactement les formulations actuelles (requis, type, longueur exacte/min/max,
`.nonempty()`), et un message local posé à côté continue bien de gagner. Suite complète : 5 suites,
37/37 verts ; `tsc --noEmit` propre.

**Conséquence sur les tags `@schema` existants** : 8 des 10 tags `@schema` posés sur des interfaces
(`IAccountDTO.ts` ×3, `IChampionMasteryDTO.ts`, `ILeagueEntryDTO_Global.ts` ×2, `ISummonerDTO_Global.ts`
×1, `ILeagueItemDTO.ts`) ne servaient qu'à faire correspondre, mot pour mot, le texte produit par
`ts-to-zod` dans `generate/schema/**` (sortie jetable, gitignorée, qui ne sert qu'à valider la
compatibilité structurelle interface ↔ schéma — jamais exécutée en production) à celui déjà écrit à
la main dans `src/schema/**/XSchema.ts` (la vraie source de vérité, conservée). Un pur doublon,
remarqué en relecture : puisque `XSchema.ts` reste la référence et que la map globale garantit
maintenant l'uniformité pour tout nouveau champ non annoté, ces 8 tags ont été **retirés** — la
génération par défaut (`z.string()`, `.optional()` déduit automatiquement du `?` de l'interface)
suffit. Les **2 tags bigint** (`@schema bigint().min(BigInt(0)).optional()` /
`@schema bigint().min(BigInt(1))` dans `ISummonerDTO_Global.ts`) sont **restés** : leur rôle n'a
rien à voir avec le texte du message, ils corrigent un vrai bug de compilation TypeScript dans le
chemin de génération par défaut de `ts-to-zod` pour `@minimum`/`@maximum` sur un `bigint` (voir
Groupe 2, et `audit-groupe1-contraintes-2026-12-21.md` (même dossier) §1.8 pour la trace complète).

Re-vérifié après retrait : `npm run generate:zod` toujours vert de bout en bout (91/91), sortie
générée plus propre (ex. `AccountSchema.zod.ts` → `puuid: z.string(), gameName: z.string().optional(),
tagLine: z.string().optional()`, sans aucun texte).

### Critères d'acceptation

- ~~Une convention unique est choisie et écrite noir sur blanc.~~ ✅ error map globale
  (`src/schema/errorMap.ts`) + schémas à la main (`XSchema.ts`) qui restent la source de vérité et
  gardent la priorité sur leurs messages.
- ~~Elle est appliquée de façon cohérente (pas un mélange ad hoc champ par champ sans raison).~~ ✅
  les 8 tags `@schema` qui dupliquaient du texte ont été retirés des interfaces ; les 2 qui
  corrigent un vrai problème de compilation (bigint) sont restés, documentés comme exception.
- `tsc --noEmit` propre, suite Jest 37/37 (dont les 7 nouveaux tests de `test/errorMap.test.ts`),
  `npm run generate:zod` vert de bout en bout. ✅

**Groupe 3 est maintenant clos.**

---

## Groupe 4 — Brancher `ts-to-zod` dans le pipeline principal

**Type suggéré** : Feature
**Risque** : Modéré (touche le pipeline de génération central)
**Effort** : M
**Dépendances** : Groupes 1, 2 et 3 (tags normalisés, génération fiable, convention de messages
actée)

### Contexte

`scripts/generate-entities-clean.ts` a deux cases (`schema`, `validator`) actuellement stubbées
`Coming soon !`, avec du code commenté qui pointait vers le générateur maison
`scripts/index/generate-validator.ts` — lui-même jamais terminé (`static schema = z.object({})`
vide). Ce plan remplace cette piste par un appel à `ts-to-zod`.

### Tâches

1. Remplacer le stub du case `schema` pour invoquer la génération `ts-to-zod` (en process, ou via
   un appel au CLI depuis le script — à trancher selon ce que permet l'API du package).
2. Décider de l'emplacement de sortie définitif : aujourd'hui `generate/schema/**` (régénéré,
   hors `src/`). Faut-il copier automatiquement vers `src/schema/**` (en remplaçant le contenu à la
   main), avec une étape de diff/revue avant d'écraser quoi que ce soit ?
3. Pour le case `validator` : **décidé** — pas de génération. Confirmé en lisant le code que
   `GenerateValidator`/`validatorContent()` ne produisait qu'un stub vide
   (`static schema = z.object({})`), alors que les vrais wrappers à la main (ex.
   `AccountValidator.ts`) ne font que 5 lignes et n'appellent que `Schema.safeParse()` — stables,
   ils ne changent jamais une fois le schéma généré. Les wrappers restent écrits à la main ; seul le
   case `schema` est branché sur `ts-to-zod`.
4. Mettre à jour les scripts npm (`generate:schema`, `generate:validator`, `generate:all`) en
   conséquence.

### Critères d'acceptation

- `npm run generate:schema` produit des fichiers utilisables sans intervention manuelle.
- Aucune régression sur les wrappers `Validator` existants.

---

## Groupe 5 — Création/migration des schémas pour les 17 namespaces, sans régression

**Type suggéré** : Feature, découpée par namespace
**Risque** : Modéré (remplace du code métier existant déjà en usage, et crée du neuf pour 10
namespaces qui n'ont jamais eu de schéma)
**Effort** : L (étalé dans le temps, namespace par namespace)
**Dépendances** : Groupe 4 terminé et fiable

### Contexte

Inventaire exact (`src/interface/` vs `src/schema/`, vérifié fichier par fichier — pas seulement par
présence de dossier) : sur les **17 namespaces** d'interfaces, **6** ont aujourd'hui un schéma à la
main réel — `Account`, `Champion`, `ChampionMastery`, `League`, `Summoner`, `TFT_Summoner` — et
parmi ceux-là, **seuls 2** (`Account`, `Summoner`) ont des tests (19 tests au total, couverture
concentrée sur ces deux-là).

> ⚠️ **Correction par rapport à une première estimation** : `TFT_League` a un **dossier**
> `src/schema/TFT_League/` (ce qui faisait croire à 7 namespaces couverts), mais son
> `index.ts` est **entièrement commenté** (`// import ... // export { ... }`) — aucun schéma réel,
> confirmé en grepant `z.object` dans le fichier (0 occurrence, contre 1 dans chacun des 6 autres).
> `TFT_League` rejoint donc la liste des namespaces à créer de zéro, ci-dessous.

Les **11 autres namespaces** (`Clash`, `Common`, `LOL_Challenges`, `LOL_Status`, `LeagueExp`,
`Match`, `Spectactor`, `TFT_League`, `TFT_Match`, `TFT_Spectactor`, `TFT_Status`) n'ont **ni schéma
ni test** — ce n'est pas une migration pour eux, mais une création de zéro. Tout faire d'un coup
serait risqué sans filet de sécurité, d'où le découpage namespace par namespace ci-dessous.

**Les tests font partie du périmètre de ce groupe**, pas un bénéfice collatéral optionnel : chaque
namespace migré ou créé doit repartir avec une suite de tests pour son schéma/validateur.

### Décision retenue — coquilles `extends Common.X_Global {}` (point 1.3 / Groupe 2 §6)

**Inventaire exact (corrigé)** : il ne s'agit pas de 4 interfaces comme d'abord repéré en testant
`--all`, mais de **31** — toutes les interfaces exportées, sans aucun membre propre, dont la seule
clause est `extends Interfaces.Common.X_Global` (vérifié par script, AST TypeScript, sur
`src/interface/**`). Elles couvrent 9 namespaces : `League`, `LeagueExp`, `TFT_League`,
`LOL_Status`, `TFT_Status`, `Spectactor`, `TFT_Spectactor`, `Summoner`, `TFT_Summoner`.

**Option retenue** : ni (a) « pointer le config `ts-to-zod` sur le fichier `Common/I*_Global.ts` »,
ni (c) « dupliquer les champs », mais une variante plus directe de (a), appliquée aux deux couches
séparément :

- **Couche génération (`generate/schema/**`, throwaway)** : ces 31 interfaces sont désormais
  **exclues** de `ts-to-zod.config.cjs` (même mécanisme que les 2 interfaces `@NotImplemented` du
  Groupe 2 tâche 8, généralisé dans `scripts/generateJsonSchema.cjs` —
  `hasEmptyExtendsOfCommonGlobal`). Justification : une coquille vide n'ajoute **rien** à valider
  structurellement au-delà de ce que l'entrée `Common` correspondante valide déjà (même interface,
  mêmes champs, zéro ajout) ; générer un fichier pour elle serait soit vide et inutile (le bug déjà
  constaté), soit une redite pure. 93 → 60 fichiers générés après exclusion (33 coquilles au total,
  31 `Common.X_Global` + 2 `@NotImplemented` déjà exclues au Groupe 2).
- **Couche réelle (`src/schema/**`, source de vérité)** : création de `src/schema/Common/` —
  un schéma Zod écrit à la main **une seule fois** par type `Common.X_Global`
  (`LeagueEntrySchema_Global`, `MiniSeriesSchema_Global`, `SummonerSchema_Global` à ce stade — les
  13 autres types suivront au fil de la migration namespace par namespace, tâches 2-3 ci-dessous).
  Chaque schéma namespace qui est une coquille **réutilise directement** le schéma Common au lieu de
  dupliquer ses champs (`export const XSchema_vN = XSchema_Global satisfies z.ZodType<...>`) — ce qui
  règle au passage, pour ces cas précis, le risque de dérive de message soulevé au Groupe 3
  (un seul endroit où `puuid is required` est écrit pour `ILeagueEntryDTO_Global`, partagé par
  `League`/`LeagueExp`/`TFT_League`, au lieu de 3 copies manuelles).

**Appliqué concrètement** à ce qui existait déjà en double : `League/v4/LeagueEntrySchema.ts`,
`League/v4/MiniSeriesSchema.ts`, `Summoner/v4/SummonerSchema.ts`, `TFT_Summoner/v1/SummonerSchema.ts`
— les 4 dupliquaient toutes `Common.X_Global` sans ajouter de champ. Corrigé au passage :
`TFT_Summoner/v1/SummonerSchema.ts` ciblait par erreur `Interfaces.ISummonerDTO` (le type de
`Summoner`, pas le sien) dans son `satisfies` — anomalie sans conséquence tant que les deux types
étaient structurellement identiques, maintenant `Interfaces.ITFT_SummonerDTO_v1`.

**Vérifié** : `node scripts/generateJsonSchema.cjs` liste explicitement les 31 exclusions ;
`npm run generate:zod` termine proprement (60 fichiers, contre 91 avant) ; `tsc --noEmit` propre ;
suite Jest 5/5 suites, 37/37 tests.

> ✅ **Incohérence résolue (confirmé par l'utilisateur, 2026-12-23)** : on garde `XSchema.ts` comme
> source de vérité (décision du Groupe 3) ; `generate/schema/**` reste jetable/validation seule. La
> tâche 4 ci-dessous (« supprimer le schéma à la main ») est donc **abandonnée telle quelle** — elle
> contredisait cette décision. Rien à supprimer : les schémas à la main restent, point final.

### Tâches

0. ~~Réviser les 6 schémas à la main existants au passage~~ — **fait** (2026-12-23), pour les 6
   namespaces `Account`, `Champion`, `ChampionMastery`, `League`, `Summoner`, `TFT_Summoner`. Un vrai
   bug trouvé et corrigé : `ChampionMasterySchema_v4.nextSeasonMilestone` était traité comme
   **requis** alors que `IChampionMasteryDTO_v4` le déclare optionnel (`nextSeasonMilestone?:`) —
   `.optional()` ajouté, aucun test existant ne couvrait ce cas (normal, aucun test n'existait encore
   pour ce namespace). Les autres namespaces revus (`Champion`, `League/LeagueItemSchema`,
   `League/LeagueListSchema`) n'ont révélé aucune incohérence.
1. ~~Pilote — namespaces avec schéma et tests existants (`Account`, `Summoner`)~~ — **fait** (couvert
   par les Groupes 2/3/5a : comparaison manuel ↔ généré faite, tags JSDoc ajustés, tests existants
   toujours verts).
2. ~~Namespaces avec schéma à la main mais sans test (`Champion`, `ChampionMastery`, `League`,
   `TFT_Summoner`)~~ — **fait (2026-12-23)**. Détail :
   - `Champion`/`ChampionMastery` : aucun `Validator` n'existait encore (seul le schéma) — créés
     (`ChampionInfoValidator`, `ChampionMasteryValidator`, `NextSeasonMilestonesValidator`,
     `RewardConfigValidator`), wirés dans `src/validator/index.ts` (absent du barrel racine).
   - `League` : les 4 `Validator` existaient déjà, mais **`LeagueItemValidator_v4`/
     `LeagueListValidator_v4` manquaient dans `src/validator/League/index.ts`**, et
     `export * from './League/index.js'` était **commenté** dans `src/validator/index.ts` — donc
     aucun validateur `League` n'était réellement atteignable via `Validators.*` avant cette
     correction, malgré le code déjà écrit.
   - `TFT_Summoner` : déjà entièrement câblé, seul le test manquait.
   - Tests créés : `test/ChampionValidator.test.ts`, `test/ChampionMasteryValidator.test.ts`,
     `test/LeagueValidator.test.ts` (couvre les 4 schémas du namespace), `test/TFT_SummonerValidator.test.ts`.
   - Vérifié : `tsc --noEmit` propre, Jest **9 suites / 62 tests** (était 5/37 avant cette tâche).
3. **Namespaces sans schéma ni test, à créer de zéro** : `Clash`, `Common`, `LOL_Challenges`,
   `LOL_Status`, `LeagueExp`, `Match`, `Spectactor`, `TFT_League` (stub mort à ignorer, repartir de
   zéro), `TFT_Match`, `TFT_Spectactor`, `TFT_Status`. Générer schéma + tests pour chacun. Ordre
   retenu : du plus petit/simple au plus complexe. **En cours (2026-12-24) :**
   - ~~`LeagueExp`~~ — **fait**. 2 interfaces, toutes deux des coquilles `extends
     Common.X_Global {}` (même mécanisme qu'au Groupe 5a) : `LeagueEntrySchema_v4`/
     `MiniSeriesSchema_v4` aliasent directement `LeagueEntrySchema_Global`/`MiniSeriesSchema_Global`.
     Validateurs `LeagueExp_LeagueEntryValidator`/`LeagueExp_MiniSeriesValidator` créés (préfixés
     pour éviter toute collision avec ceux de `League`/`TFT_League` dans le barrel racine). Tests :
     `test/LeagueExpValidator.test.ts`.
   - ~~`TFT_League`~~ — **fait**. Stub mort (`index.ts` entièrement commenté) repris de zéro, comme
     prévu. 4 interfaces : `IMiniSeriesDTO_v1` est une coquille (alias `MiniSeriesSchema_Global`) ;
     `ILeagueItemDTO_v1`/`ILeagueListDTO_v1` sont autonomes (pas d'extends) ; `ILeagueEntryDTO_v1`
     **étend** `Common.ILeagueEntryDTO_Global` mais ajoute ses propres champs (`ratedTier`,
     `ratedRating`) — donc **pas** une coquille éligible à l'alias : schéma complet écrit à la main
     (commenté pour expliquer pourquoi il diffère du cas `LeagueExp`), reprenant les champs de
     `Common.ILeagueEntryDTO_Global` + les 2 champs propres. Particularité relevée en comparant à
     `League`/`LeagueExp` : pas de `puuid` sur `ILeagueItemDTO_v1` (remplacé par `summonerId`,
     requis, sans contrainte de longueur documentée — `TODO` dans l'interface source), et
     `miniSeries` y est **requis** (pas optionnel, contrairement à `League.ILeagueItemDTO_v4`).
     Validateurs `TFT_LeagueEntryValidator`/`TFT_LeagueItemValidator`/`TFT_LeagueListValidator`/
     `TFT_LeagueMiniSeriesValidator` créés. Tests : `test/TFT_LeagueValidator.test.ts`.
   - ~~`LOL_Status` + `TFT_Status`~~ — **fait ensemble** (4 interfaces chacun, **toutes** des
     coquilles `extends Common.X_Global {}` sur les **mêmes 4 types** : `IContentDTO_Global`,
     `IUpdateDTO_Global`, `IStatusDTO_Global`, `IPlatformDataDTO_Global`). A nécessité d'écrire ces
     4 schémas Common manquants au passage (`ContentSchema_Global`, `UpdateSchema_Global`,
     `StatusSchema_Global`, `PlatformDataSchema_Global`, dans `src/schema/Common/`) — les deux
     namespaces n'en sont plus que de simples alias, comme `LeagueExp`. Convention de nommage
     confirmée en lisant les barrels d'interfaces existants : `LOL_Status` (jeu de base) garde des
     noms **non préfixés** (`IContentDTO_v4`, `Validators.ContentValidator`...) alors que
     `TFT_Status` utilise le préfixe `TFT_` (`ITFT_ContentDTO_v1`, `Validators.TFT_ContentValidator`...)
     — c'est la convention déjà en place pour distinguer les deux dans le barrel racine plat
     (`export *`), reprise telle quelle. Tests : `test/LOL_StatusValidator.test.ts`,
     `test/TFT_StatusValidator.test.ts`.
   - ~~`Clash`~~ — **fait**. 4 interfaces, aucune n'étend `Common.*` (namespace autonome). Champs
     `position`/`role` de `IPlayerDTO_v1` convertis en unions littérales inline au Groupe 5a (évite le
     bug `fixOptionalAny`) — **révisé depuis, voir l'addendum en fin de groupe** : revenus à
     `Declarations.ClashPosition | string` / `Declarations.ClashRole | string`, `skipValidation: true`
     sur l'entrée `PlayerSchema`.
     `registrationTime`/`startTime` (`ITournamentPhaseDTO_v1`) sont de simples `bigint` sans borne
     documentée → `z.bigint()` direct, aucun tag `@schema` nécessaire (confirmé dans l'audit Groupe 1 :
     un `bigint` sans contrainte ne demande aucun tag). Validateurs `Clash_PlayerValidator`,
     `Clash_TeamValidator`, `Clash_TournamentValidator`, `Clash_TournamentPhaseValidator`. Tests :
     `test/ClashValidator.test.ts`.
   - ~~`Spectactor`~~ — **fait**. 9 interfaces : 7 coquilles pures (alias direct du schéma Common
     correspondant) + 2 qui étendent `Common.*` en ajoutant leur propre champ `bot: boolean`
     (`ICurrentGameParticipant_v4`, `IParticipant_v4`) — donc pas éligibles à l'alias, schémas
     complets écrits à la main (mêmes champs que le type Common + `bot`), commentés pour expliquer
     pourquoi. A nécessité d'écrire les **9 derniers** schémas Common manquants au passage
     (`BannedChampionSchema_Global`, `CurrentGameInfoSchema_Global`,
     `CurrentGameParticipantSchema_Global`, `FeaturedGameInfoSchema_Global`,
     `FeaturedGamesSchema_Global`, `GameCustomizationObjectSchema_Global`, `ObserverSchema_Global`,
     `ParticipantSchema_Global`, `PerksSchema_Global`) — **les 13 types `Common.X_Global` ont
     maintenant tous un schéma écrit à la main**, zéro orphelin restant. Au passage, **2 champs
     `puuid` trouvés sans tag `@minLength`/`@maxLength`** dans `IParticipant_Global.ts` et
     `ICurrentGameParticipant_Global.ts` (oubli, incohérent avec tous les autres `puuid` du projet,
     tous documentés 78 caractères) — tag ajouté par cohérence. Validateurs créés pour les 9 types
     (préfixe `Clash_`-style, ici sans préfixe car `Spectactor` est "jeu de base" dans la convention
     déjà en place, comme `League`/`LOL_Status`). Tests : `test/SpectactorValidator.test.ts`.
   - ~~`TFT_Spectactor`~~ — **fait**, mirroir exact de `Spectactor` mais **les 9** interfaces sont
     des coquilles pures cette fois (contrairement à `Spectactor`, `ITFT_Participant_v5` n'ajoute
     **pas** de champ `bot`) — tous les schémas sont de simples alias Common, aucune écriture de
     champ dupliquée. Validateurs préfixés `TFT_`. Tests : `test/TFT_SpectactorValidator.test.ts`.
   - Vérifié après chaque namespace : `node scripts/generateJsonSchema.cjs` (config régénérée),
     `tsc --noEmit` propre, Jest **16 suites / 119 tests** (était 9/62 avant cette tâche).
   - ~~`TFT_Match`~~ — **fait**. 7 interfaces, namespace autonome (aucun `extends Common.*`).
     Deux corrections appliquées à l'interface source en cours de route, par cohérence avec le
     reste du projet : `IParticipantDTO_v1.puuid` n'avait **aucun** tag de longueur (juste un
     `// TODO`) — ajout de `@minLength 78`/`@maxLength 78`, comme tous les autres `puuid` du
     projet ; `ITraitDTO_v1.style: Declarations.TraitStyle | number` convertie en union littérale
     inline (`0 | 1 | 2 | 3 | 4 | number`), même raison que les enums `string` précédents (bug
     `fixOptionalAny` de `ts-to-zod` sur un `enum` importé dans une union) — **révisé depuis, voir
     l'addendum en fin de groupe** : revenu à `Declarations.TraitStyle | number`, `skipValidation: true`
     sur l'entrée `TraitSchema`. Validateurs préfixés
     `TFT_` (dont `TFT_MatchParticipantValidator`, nommé ainsi — pas juste `TFT_ParticipantValidator`
     — pour ne pas entrer en collision avec celui de `TFT_Spectactor` dans le barrel racine plat).
     Tests : `test/TFT_MatchValidator.test.ts`.
   - ~~`Match`~~ — **fait**. Le plus gros des 11 namespaces (17 fichiers d'interface, ~1000 lignes,
     dont `IChallengesDTO` à 146 champs `number`/`number[]` tous requis, et `IParticipantDTO` à 139
     champs) : écrit via un petit script Node ponctuel (lecture AST-légère par regex du fichier
     interface) pour générer le `z.object({...})` de `IChallengesDTO` sans risque de faute de frappe
     sur 146 noms de champs, puis vérifié champ par champ (ensemble des noms interface vs schéma,
     diff vide des deux côtés). 3 fichiers de l'interface source **non repris** : `IMatchIds_v5` (non
     exporté dans le barrel `Interfaces.*`, donc impossible à typer `satisfies z.ZodType<...>` sans
     sortir du barrel — inutilisé ailleurs dans le code, laissé de côté) et `ITimelineDTO_v5`/
     `IMatchTimelineDto_v5` (interfaces réellement vides, tous les membres commentés — même cas que
     les 2 exclusions `@NotImplemented` déjà connues du Groupe 2 tâche 8, non exportées non plus).
     **Deux incohérences structurelles repérées mais non corrigées** (à trancher séparément, pas de
     simple ajout de tag JSDoc comme les cas habituels) : `ITeamDTO_v5.objectives` est typé
     `IObjectiveDTO_v5` (singulier, 2 champs) alors que l'API Match-v5 réelle documente normalement un
     objet `objectives` avec baron/dragon/champion/tower/etc. (type `IObjectivesDTO_v5`, pluriel,
     déjà présent dans le namespace) — repris tel quel dans le schéma, avec un `@remarks` expliquant
     le doute ; `IParticipantDTO_v5.challenges` est typé `IChallengesDTO[]` (tableau) alors que l'API
     documente normalement un objet `challenges` unique par participant — également repris tel quel
     avec `@remarks`. Par ailleurs, `IParticipantDTO_v5.puuid` n'avait aucun tag de longueur (ajout
     `@minLength 78`/`@maxLength 78`, comme partout ailleurs) et
     `championTransform: Declarations.KaynChampionTransform | number` converti en union littérale
     inline (`0 | 1 | 2 | number`), même raison `fixOptionalAny` que les cas précédents (import
     `Declarations` retiré du fichier, devenu inutile) — **révisé depuis, voir l'addendum en fin de
     groupe** : revenu à `Declarations.KaynChampionTransform | number` (import `Declarations`
     réajouté), `skipValidation: true` sur l'entrée `Match_ParticipantSchema`. Validateurs
     majoritairement non préfixés
     (namespace "jeu de base"), sauf deux renommés pour éviter une collision dans le barrel racine
     plat : `MatchParticipantValidator` (pas `ParticipantValidator`, déjà pris par `Spectactor`) et
     `MatchPerksValidator` (pas `PerksValidator`, déjà pris par `Spectactor`). Tests :
     `test/MatchValidator.test.ts`.
   - ~~`LOL_Challenges`~~ — **fait** (traité en parallèle de `Match`). Des 6 interfaces de ce
     dossier marquées `@NotImplemented` (`IChallengePercentile_v1`, `IChallengePercentiles_v1`,
     leurs types `Percentiles`/`PercentileType`, `IChallengeInfo_v1`, `IChallengePoint_v1`,
     `IPlayerClientPreference_v1`, `IPlayerInfoDTO_v1`), **aucune n'est exportée** dans
     `src/interface/LOL_Challenges/index.ts` — confirmé en lisant le barrel : seules
     `IApexPlayerInfoDTO_v1` et `IChallengeConfigInfoDTO_v1` y figurent. `@NotImplemented` ne veut
     donc **pas** dire "exclu de la génération" (confirmé par ailleurs via `Match/IMatchIds.ts`,
     non `@NotImplemented` mais non exporté non plus et déjà dans `ts-to-zod.config.cjs`) — c'est le
     fait de ne pas être exporté par le barrel qui rend un type impossible à typer
     `satisfies z.ZodType<Interfaces.X>`, pas le tag en lui-même. Seuls les 2 types réellement
     exportés ont donc un schéma : triviale pour `IApexPlayerInfoDTO_v1` (ajout du tag
     `@minLength`/`@maxLength 78` manquant sur `puuid`, comme partout ailleurs) ; plus intéressante
     pour `IChallengeConfigInfoDTO_v1` :
     - `state`/`tracking` (`Declarations.State | number` / `Declarations.Tracking | number`) convertis
       en unions littérales inline, même raison `fixOptionalAny` que les cas précédents — **révisé
       depuis, voir l'addendum en fin de groupe** : revenus à `Declarations.State | number` /
       `Declarations.Tracking | number`, `skipValidation: true` sur l'entrée `ChallengeConfigInfoSchema`.
     - **Bug réel trouvé et corrigé** : `localizedNames`/`thresholds` étaient typés `Map<...>` —
       or la réponse de l'API Riot est du JSON désérialisé, donc un objet JS simple à l'exécution,
       **jamais** une vraie instance `Map`. Vérifié empiriquement : `z.map().safeParse(objetSimple)`
       échoue, `z.record().safeParse(objetSimple)` réussit. `Map` aurait fait échouer la validation
       sur **toute** donnée réelle reçue de l'API — type corrigé en `Record<string, ...>`, schéma en
       `z.record()`. Test dédié confirmant qu'une vraie instance `Map` est désormais rejetée (puisque
       ce n'est plus ce que l'interface documente).
     Validateurs préfixés `LOL_` (`LOL_ApexPlayerInfoValidator`, `LOL_ChallengeConfigInfoValidator`).
     Tests : `test/LOL_ChallengesValidator.test.ts`.
   - Vérifié après chaque namespace : `node scripts/generateJsonSchema.cjs` (config régénérée),
     `tsc --noEmit` propre, Jest **19 suites / 147 tests** (était 9/62 avant cette tâche). Parité de
     champs vérifiée par script pour les deux interfaces `Match` à fort volume (`IChallengesDTO` 146
     champs, `IParticipantDTO` 139 champs) : 0 champ manquant, 0 champ en trop des deux côtés.
   - **Les 11 namespaces de la tâche 3 sont maintenant tous traités.** Plus rien en "reste à faire"
     pour cette tâche.
4. ~~Supprimer le schéma à la main une fois le schéma généré confirmé équivalent~~ — **abandonnée**,
   voir note ci-dessus.

### Bilan — Groupe 5 terminé (2026-12-24)

Les 17 namespaces ont désormais chacun un schéma écrit à la main et câblé dans `src/schema/index.ts`/
`src/validator/index.ts`. Précision pour `Common` (le 17ᵉ) : ce n'est pas un namespace « endpoint »
comme les 16 autres — ses 13 types `X_Global` n'ont pas de `Validator` ni de fichier de test dédiés
en leur nom propre, parce qu'aucune convention de ce genre n'existe dans le code pour lui (il n'est
jamais consommé directement via `Interfaces.ICommonXxx`, seulement via `Interfaces.Common.IXxx_Global`
et les alias des 9 namespaces qui l'`extends`). Les 13 schémas Common sont néanmoins **tous** exercés
indirectement par les tests des namespaces qui les consomment (`League`/`LeagueExp`/`TFT_League` pour
`LeagueEntry`/`MiniSeries`, `Summoner`/`TFT_Summoner` pour `Summoner`, `LOL_Status`/`TFT_Status` pour
`Content`/`Update`/`Status`/`PlatformData`, `Spectactor`/`TFT_Spectactor` pour les 9 types liés au jeu
en cours) — couverture complète, juste pas sous un nom `CommonValidator` qui n'aurait pas de sens
architectural ici.

Jest final : **19 suites / 147 tests**, `tsc --noEmit` propre, `node scripts/generateJsonSchema.cjs`
exclut correctement les coquilles `Common.*_Global` (31) et les interfaces non exportées par leur
barrel (`Match/IMatchIds`, `Match/ITimelineDTO`, `Match/IMatchTimelineDto`, + les 2 `@NotImplemented`
du Groupe 2).

### Addendum (2026-12-24) — retour sur les enums partagés, cause réelle du bug `fixOptionalAny`

**Les unions littérales inline décrites plus haut dans ce groupe sont dépassées et n'ont jamais été
la décision finale.** Plusieurs champs listés ci-dessus comme convertis en union littérale
(`ClashPosition`/`ClashRole` dans `Clash/IPlayerDTO`, `TraitStyle` dans `TFT_Match/ITraitDTO`,
`KaynChampionTransform` dans `Match/IParticipantDTO`, `State`/`Tracking` dans
`LOL_Challenges/IChallengeConfigInfoDTO`, ainsi que `maintenance_status`/`incident_severity`/
`platforms`/`publish_locations` passés nu en `string`/`string[]` au Groupe 2 tâche 5) ont été
**revenus en arrière** : objection soulevée que dupliquer la liste des valeurs légales dans chaque
interface, même pour un enum utilisé par une seule entité aujourd'hui, casse la réutilisation si un
second usage apparaît demain — l'enum existe justement pour éviter ça.

Investigation empirique (reproduction isolée, hors du repo, de 6 variantes du même champ) : la
cause réelle n'est **pas** spécifique aux `enum` ni aux unions — c'est **toute référence de type
importée d'un autre fichier** que `fixOptionalAny` marque à tort comme optionnelle (un simple
`type X = 'A'|'B'` importé échoue identiquement, même seul, hors union). Seule une déclaration
**dans le même fichier** que l'interface passe la validation de `ts-to-zod` ; une variante dérivée en
type gabarit (`` `${EnumX}` ``) « passe » aussi mais dégrade silencieusement en `z.string()` — aucune
validation réelle, écarté comme solution.

**Décision retenue** : le schéma écrit à la main (source de vérité, voir note en tête de ce plan)
n'a pas besoin de contourner cette limitation — `tsc --strict` confirme que
`z.union([z.enum(Declarations.X), string])` satisfait bien `z.ZodType<Interfaces.Y>` même avec
l'enum importé d'un autre fichier ; la limitation est interne à l'étape de validation de
`ts-to-zod`, pas une vraie contrainte TypeScript/Zod. Les interfaces ont donc toutes retrouvé leur
référence `Declarations.X | primitif` (plus aucune liste de valeurs recopiée en inline), et chaque
champ concerné est marqué `skipValidation: true` dans `ts-to-zod.config.cjs`, avec un commentaire
explicite par entrée. `scripts/generate-zod.cjs` a été réécrit en conséquence : le flag CLI
`--skipValidation` de `ts-to-zod` est global (il ne lit pas le champ par entrée), donc le script lit
lui-même ce champ et boucle `--config=<nom>` namespace par namespace pour la passe de validation,
en sautant uniquement les entrées marquées.

Au passage, un **nativeEnum → enum** : `z.nativeEnum()` étant dépréciée dans la version de Zod
installée (remplacée par `z.enum()`, type-identique), tous les schémas concernés utilisent `z.enum()`.

**Audit complet, pas seulement les champs initialement repérés** : plutôt que de se limiter aux
champs ci-dessus, chaque enum de `src/declaration/enum.ts` a été recroisé avec chaque champ
correspondant de `src/interface/**`, ce qui a mis au jour **4 champs jamais signalés auparavant**
(plain `string`/`string[]`, sans historique) : `Common/ICurrentGameInfo_Global.gameType`/`gameMode`,
`Match/IInfoDTO.gameMode`/`gameType`, et `Common/ILeagueEntryDTO_Global.queueType` (+ son
inheriteur `TFT_League/ILeagueEntryDTO`, qui hérite le champ via `extends` sans le référencer
littéralement).

**Résultat final** : 60 entrées dans `ts-to-zod.config.cjs`, **11** marquées `skipValidation: true`
(`PlayerSchema`, `ChallengeConfigInfoSchema`, `Match_ParticipantSchema`, `TraitSchema`,
`CurrentGameInfo_GlobalSchema`, `FeaturedGameInfo_GlobalSchema`, `LeagueEntry_GlobalSchema`,
`Status_GlobalSchema`, `Update_GlobalSchema`, `Match_InfoSchema`, `LeagueEntrySchema` côté
`TFT_League`), **49** validées normalement par `ts-to-zod`. Vérifié par deux voies indépendantes :
recoupement statique (grep de chaque champ `Declarations.X` contre les entrées `skipValidation`) et
ré-exécution complète de `npm run generate:zod` (exit 0, mêmes 11 noms listés comme exclus). `tsc
--noEmit` propre, Jest **19 suites / 147 tests** inchangé tout au long de ce retour en arrière.

### Critères d'acceptation

- Les tests existants (19/19 aujourd'hui) restent verts après chaque namespace migré. ✅
- Les 17 namespaces ont chacun un schéma généré et une suite de tests dédiée à la fin du groupe. ✅
  (nuance `Common` ci-dessus)
- Aucun schéma à la main résiduel sans justification documentée (ex. cas trop spécifique pour la
  génération, volontairement gardé à la main).

---

## Groupe 6 — Retirer le code mort du générateur maison

**Type suggéré** : Task de nettoyage (chore)
**Risque** : Nul, une fois le Groupe 4 confirmé
**Effort** : XS
**Dépendances** : Groupe 4 (confirmation que `ts-to-zod` remplace cette piste)

### Contexte

`scripts/index/generate-validator.ts` et `InterfaceData.validatorContent()` sont un stub jamais
terminé. Si le Groupe 4 confirme que `ts-to-zod` est le moteur retenu, ce code devient définitivement
mort (dans la même veine que le nettoyage déjà fait pour `generate-class.ts`/`interfaceData.ts`,
voir `completed/plan-mise-a-jour-dependances-2025-12-11.md` Groupe 4).

### Tâches

1. ~~Supprimer `GenerateValidator` et `validatorContent()`~~ — **fait** : `scripts/index/generate-validator.ts`
   supprimé (pas déplacé vers `scripts/obsolet/` — rien n'en dépendait, aucune valeur à le garder) ;
   `InterfaceData.validatorContent()` et `getValidatorClassesName()` retirés. Les cases `schema`/
   `validator` de `scripts/generate-entities-clean.ts` (déjà de simples stubs `Coming soon !`) et les
   scripts npm `generate:schema`/`generate:validator`/`generate:all` qui les invoquaient ont été
   retirés avec, remplacés par un commentaire pointant vers `generate:zod`/`ts-to-zod` (le pipeline
   réellement retenu, voir Groupe 4) et la décision actée de garder les wrappers `Validator` écrits à
   la main (Groupe 4 tâche 3).
2. ~~Nettoyer les références associées (`NamespaceIndexTypes.VALIDATOR`/`CLASSES`)~~ — **fait** :
   `CLASSES` n'était déjà plus invoqué nulle part (son générateur avait été retiré le 2026-12-21, voir
   « Hors scope » ci-dessous) ; `VALIDATOR` ne l'était que par le code retiré à la tâche 1. L'énum
   `NamespaceIndexTypes` ne porte plus que `INTERFACE`. Nettoyage étendu, au passage, à deux méthodes
   mortes qui n'existaient que pour distinguer `CLASSES`/`VALIDATOR` dans un en-tête JSDoc et n'étaient
   **jamais appelées** (confirmé par recherche des appels) : `HeaderInfo.generateJsDocHeader()` et
   `InterfaceParser.#generateJsDocHeader()` (dont les deux seuls appels existaient déjà en commentaire).

### Bilan — Groupe 6 terminé (2026-12-24)

Vérifié que ce nettoyage ne touche à aucune étape utilisée par les GitHub Actions : les workflows de
déploiement (`deploy package - prod.yml`, `deploy package alpha.yml`) n'appellent que
`build:tsup_pack`/`build:package`, et `pullrequest-validation.yml` n'appelle que `eslint`/
`build:tsup_pack` — aucun n'invoque `generate`, `generate:validator` ni le générateur maison. Suite de
validation complète, après coup :
- `npx tsc --noEmit` (projet principal) : propre.
- `npm run generate:index` (seul appel restant du générateur maison `ts-morph`, via `ts-node`) :
  s'exécute toujours sans erreur, 17 namespaces générés.
- `npx eslint .` : 42 problèmes (11 erreurs), identique à l'état de `dev` avant ce plan — tous dans
  `.shared-rules/` (sous-module, hors périmètre), zéro dans les fichiers touchés. Au passage,
  `ts-to-zod.config.cjs` (fichier régénéré, committé mais jamais formaté aux règles du projet) a été
  ajouté aux `globalIgnores` d'`eslint.config.mjs` — sans ça, `npm run eslint` aurait fini en échec
  (62 erreurs de style) dès que cette branche serait soumise à `pullrequest-validation.yml`.
- `npx cross-env NODE_OPTIONS=--experimental-vm-modules jest --coverage` : 19 suites / 147 tests, vert.
- `npx tsup --config tsup.config.ts` (`build:tsup_pack`, identique à la CI) : build CJS + ESM + types
  réussi.
- `node scripts/generate-zod.cjs` : exit 0, mêmes 11 entrées `skipValidation` listées comme exclues.

### Critères d'acceptation

- ~~Aucune référence résiduelle au code retiré.~~ ✅
- ~~Suite de validation (`tsc`, `eslint`, `jest`, `build`) verte.~~ ✅

**Groupe 6 est maintenant clos.**

---

## Hors scope de ce plan

| Sujet | Raison |
|---|---|
| Génération du type `CLASSES` (entités) | Le seul générateur qui l'utilisait (`generate-class.ts`) a été retiré comme code mort le 2026-12-21 (voir plan de dépendances, Groupe 4) — non repris ici. |

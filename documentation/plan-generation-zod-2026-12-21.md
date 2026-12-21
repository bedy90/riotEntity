# Plan — Automatiser la génération des schémas/validateurs Zod via `ts-to-zod`

Contexte : les validateurs actuels (`src/validator/**`) et leurs schémas Zod (`src/schema/**`) sont
**écrits à la main** aujourd'hui. Le générateur maison (`ts-morph`, cases `schema`/`validator` de
`scripts/generate-entities-clean.ts`) est désactivé (`Coming soon !`) et son implémentation réelle
(`scripts/index/generate-validator.ts` + `InterfaceData.validatorContent()`) n'a jamais dépassé le
stade de squelette — elle génère littéralement `static schema = z.object({});` (schéma vide, aucune
propriété). `ts-to-zod` est déjà une dépendance du projet (bump `3 → 5` fait le 2026-12-21, voir
`plan-mise-a-jour-dependances-2025-12-11.md` Groupe 3) et sait déjà lire des tags JSDoc
(`@minLength`, `@format`, `@pattern`, `@discriminator`…, voir [JSDocTag.md](JSDocTag.md)) pour
produire exactement ce que les schémas actuels font à la main.

**Constat déclencheur** : les tags JSDoc présents sur les interfaces (ex. `@length 78` sur
`IAccountRegionDTO_v1.puuid`) ne correspondent à **aucun** tag reconnu par `ts-to-zod` (qui connaît
`@minLength`/`@maxLength`, pas `@length`) et ne sont lus par **rien** d'autre dans le pipeline — ce
sont des commentaires décoratifs. La contrainte réelle (`.length(78, {...})`) n'existe que dans
`src/schema/Account/v1/AccountSchema.ts`, écrite à la main. Deux sources de vérité qui peuvent
diverger silencieusement — c'est le problème que ce plan corrige.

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

### Tâches

1. Lister toutes les contraintes codées à la main dans `src/schema/**/*.ts` : `.min()`, `.max()`,
   `.length()`, `.regex()`, `.email()`/formats, valeurs par défaut, `.strict()`, unions
   discriminées, et les messages d'erreur personnalisés associés.
2. Lister tous les tags JSDoc actuellement présents dans `src/interface/**/*.ts` (`@length`,
   `@minimum`, etc.) via un grep ciblé.
3. Comparer les deux listes : repérer (a) les contraintes codées sans tag correspondant, (b) les
   tags présents mais non reconnus par `ts-to-zod` (ex. `@length`), (c) les tags corrects mais avec
   une valeur périmée par rapport au schéma à la main.
4. Réécrire les tags pour couvrir chaque contrainte réelle, dans le vocabulaire supporté (ex.
   `@length 78` → `@minLength 78` + `@maxLength 78`).
5. Ne pas encore toucher aux messages d'erreur personnalisés (voir Groupe 3).

### Critères d'acceptation

- Un tableau de correspondance (contrainte codée ↔ tag JSDoc) existe pour chaque interface ayant un
  schéma à la main.
- Plus aucun tag non reconnu par `ts-to-zod` ne subsiste sans conversion documentée.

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
(`AccountRegionSchema.zod.ts`) n'a pas encore été généré. Deux symptômes distincts à investiguer :
un chemin de config obsolète/incorrect, et un possible problème d'ordre de génération entre
schémas interdépendants. Il existe aussi un `ts-to-zod.config.cjs` **à la racine du repo, committé,
daté d'août 2025**, qui coexiste avec celui régénéré à la volée dans `scripts/` — source de
confusion (le CLI choisit celui de la racine par défaut) à clarifier/nettoyer en premier.

### Tâches

1. Clarifier le rôle du `ts-to-zod.config.cjs` racine (committé, périmé) : doit-il être supprimé du
   repo, remplacé par celui généré sous `scripts/`, ou les deux ont-ils un rôle distinct voulu ?
2. Vérifier dans `scripts/generateJsonSchema.cjs` pourquoi un chemin comme
   `src/interface/_Global/IBannedChampion_Global.ts` est généré alors que le fichier source
   n'existe pas (nom de fichier différent ? dossier différent ? bug de génération du config ?).
3. Déterminer si `ts-to-zod --all` a besoin d'un ordre de génération particulier pour les schémas
   qui se référencent entre eux (ex. génération en deux passes avec `--skipValidation` puis
   validation finale une fois tous les fichiers présents).
4. Valider que `npx ts-to-zod --all` se termine sans erreur sur l'ensemble des interfaces actuelles.

### Critères d'acceptation

- `npx ts-to-zod --all` réussit de bout en bout, sans intervention manuelle.
- Le rôle du fichier de config racine est clarifié et documenté (gardé, supprimé, ou remplacé).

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

### Tâches

1. Vérifier précisément, avec un exemple réel, la syntaxe supportée par `ts-to-zod` pour un message
   personnalisé sur `@minLength`/`@maxLength`/`@minimum`/`@maximum`.
2. Vérifier si le tag d'échappement `@schema` (qui permet d'injecter une expression Zod brute,
   d'après la doc du package) peut reproduire la fonction `error: (issue) => ...` actuelle champ
   par champ, pour les cas où la génération standard ne suffit pas.
3. Trancher : (a) adopter les messages par défaut/standard de `ts-to-zod` et mettre à jour les
   tests existants en conséquence, ou (b) reproduire les messages actuels via les tags avec message
   personnalisé, ou (c) garder `@schema` comme échappatoire ciblée pour les champs qui le
   nécessitent vraiment (ex. la distinction requis/type).
4. Documenter la convention retenue dans `documentation/JSDocTag.md`.

### Critères d'acceptation

- Une convention unique est choisie et écrite noir sur blanc.
- Elle est appliquée de façon cohérente (pas un mélange ad hoc champ par champ sans raison).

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
3. Pour le case `validator` : les classes `Validator` actuelles (ex. `AccountValidator.ts`) sont
   déjà de **très fins wrappers** (5 lignes, juste un appel à `Schema.safeParse()`). Évaluer si une
   génération est même nécessaire ici, ou si ces wrappers peuvent rester écrits à la main (stables,
   ne changent jamais une fois le schéma généré) — probablement l'option la plus simple.
4. Mettre à jour les scripts npm (`generate:schema`, `generate:validator`, `generate:all`) en
   conséquence.

### Critères d'acceptation

- `npm run generate:schema` produit des fichiers utilisables sans intervention manuelle.
- Aucune régression sur les wrappers `Validator` existants.

---

## Groupe 5 — Migration progressive des schémas existants, sans régression

**Type suggéré** : Feature, découpée par namespace
**Risque** : Modéré (remplace du code métier existant déjà en usage)
**Effort** : L (étalé dans le temps, namespace par namespace)
**Dépendances** : Groupe 4 terminé et fiable

### Contexte

Seuls `Account` et `Summoner` ont des tests aujourd'hui. Les autres namespaces (`Champion`,
`League`, `ChampionMastery`, `TFT_*`, `Clash`, `Match`…) ont des schémas à la main **sans test**
(couverture à 0 % observée sur plusieurs d'entre eux via `npm test --coverage`). Migrer tout
d'un coup serait risqué sans filet de sécurité.

### Tâches

1. Commencer par les deux namespaces déjà testés (`Account`, `Summoner`) comme pilote : générer via
   `ts-to-zod`, comparer au schéma actuel, ajuster les tags jusqu'à ce que les tests existants
   passent (ou soient mis à jour selon la convention actée au Groupe 3).
2. Étendre namespace par namespace aux autres, en ajoutant des tests manquants au passage dans la
   mesure du possible (hors scope strict de ce plan, mais signalé comme bénéfice collatéral).
3. Supprimer le schéma à la main une fois le schéma généré confirmé équivalent (ou supérieur).

### Critères d'acceptation

- Les tests existants (19/19 aujourd'hui) restent verts après chaque namespace migré.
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
voir `plan-mise-a-jour-dependances-2025-12-11.md` Groupe 4).

### Tâches

1. Supprimer (ou déplacer vers `scripts/obsolet/`, par cohérence) `GenerateValidator` et
   `validatorContent()`.
2. Nettoyer les références associées (`NamespaceIndexTypes.VALIDATOR`/`CLASSES` si plus utilisées
   ailleurs).

### Critères d'acceptation

- Aucune référence résiduelle au code retiré.
- Suite de validation (`tsc`, `eslint`, `jest`, `build`) verte.

---

## Hors scope de ce plan

| Sujet | Raison |
|---|---|
| Génération du type `CLASSES` (entités) | Le seul générateur qui l'utilisait (`generate-class.ts`) a été retiré comme code mort le 2026-12-21 (voir plan de dépendances, Groupe 4) — non repris ici. |
| Ajout de tests pour les namespaces non couverts aujourd'hui | Mentionné comme bénéfice collatéral du Groupe 5, mais pas un objectif en soi de ce plan. |

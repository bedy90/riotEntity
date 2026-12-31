# CLAUDE.md

Instructions pour Claude Code (claude.ai/code) dans ce dépôt.

## Projet

`@bedy90/riotentity` — bibliothèque TypeScript qui fournit des interfaces, des schémas Zod et des
validateurs pour les DTO de l'API Riot Games. Aucune logique de requête HTTP ici : uniquement des
types/schémas/validateurs. Publié sur le registre GitHub Packages.

## Architecture

Trois arborescences parallèles, un dossier par namespace Riot (`<Namespace>/<version>/`) :

- `src/interface/<Namespace>/<version>/IXxxDTO.ts` — interfaces TypeScript pures.
- `src/schema/<Namespace>/<version>/XxxSchema.ts` — schémas Zod (`.strict()` sauf exception
  justifiée), `satisfies z.ZodType<Interfaces.IXxx>` pour forcer la synchro interface <-> schéma
  à la compilation.
- `src/validator/<Namespace>/<version>/XxxValidator.ts` — classe statique `.validate()` qui
  enveloppe `schema.safeParse()`.

Chaque namespace a son propre `index.ts` (barrel). Les barrels racines
(`src/interface/index.ts`, `src/schema/index.ts`, `src/validator/index.ts`) ré-exportent tout, et
`src/riotentity.ts` ré-exporte le tout à plat + sous forme de namespaces
`Declarations`/`Interfaces`/`Schemas`/`Validators`.

### Namespace/version dupliqué (réutilisation)

Quand deux namespaces/versions partagent exactement la même forme de DTO (ex. `League` vs
`LeagueExp`, `Match/v5` vs `LOL_RSO_Match/v1`) :
- l'interface du doublon étend l'interface globale sans rien ajouter :
  `export interface IX_v4 extends Interfaces.Common.IX_Global {}`
- le schéma du doublon réutilise le schéma global tel quel :
  `export const XSchema_v4 = XSchema_Global satisfies z.ZodType<Interfaces.IPrefixed_X_v4>;`
- un tag JSDoc `@prefix` (ex. `@prefix LeagueExp_`, `@prefix RSOMatch_`) marque ces doublons ; seul
  l'alias préfixé est exporté nu depuis l'`index.ts` du namespace dupliqué, pour éviter les
  collisions de noms dans les barrels (le nom brut `IX_v4` reste déclaré dans son propre fichier,
  mais seul `IPrefixed_X_v4` sort du barrel).

### Champ disparu de la doc Riot (`@removed`)

Quand un champ disparaît de la doc Riot actuelle, ne JAMAIS le supprimer : le rendre optionnel
(`champ?: Type`) avec un tag JSDoc `@removed` expliquant le contexte, pour rester compatible avec
d'anciennes réponses encore en cache quelque part. Exemples :
`ILeagueEntryDTO_Global.summonerId`, `ICurrentGameParticipant_Global.summonerId`,
`IChampionInfo_v3.maxNewPlayerLevel`.

### Mapping de types Riot -> TypeScript

| Riot | TypeScript |
|---|---|
| `int` | `number` |
| `long` | `bigint` (`z.bigint()`) |
| `boolean` | `boolean` |
| `List[X]` | `X[]` |
| `Map`/`object` | `Record<string, X>` (jamais `Map`) |

### Validateur de champ isolé (hors DTO)

Cas particulier, distinct du trio interface/schéma/validateur habituel : un champ dont la
contrainte (longueur, format...) est partagée par plusieurs DTO (ex. `puuid`, `gameName`,
`tagLine`) peut avoir son propre schéma/validateur, pensé pour valider la VALEUR seule (un
`string`), pas un DTO complet.

- Emplacement : `src/schema/Common/Fields/XSchema.ts` + `src/validator/Common/Fields/XValidator.ts`
  (voir `PuuidSchema`/`PuuidValidator`, `GameNameSchema`/`GameNameValidator`,
  `TagLineSchema`/`TagLineValidator`).
- **Pas d'interface dédiée** : le type TypeScript est déjà `string`, donc `src/interface/` n'a rien
  à y ajouter — seuls le schéma et le validateur existent pour ce cas.
- Signature du validateur : `static validate(value: string): ZodSafeParseResult<string>` (pas
  `obj: any` comme pour un DTO), qui appelle directement `Schemas.CommonSchema.XSchema.safeParse(value)`
  — pas d'alias par namespace/version puisque ce n'est pas rattaché à un DTO précis.
- Câblage des barrels : `src/schema/Common/index.ts` exporte `./Fields/index.js`, et
  `src/validator/index.ts` exporte `./Common/index.js` (qui ré-exporte `./Fields/index.js`).
- Convention de tests : la matrice à 4 catégories de la section suivante ne s'applique PAS ici
  (il n'y a pas d'interface à annoter, donc pas de distinction typé/non typé sur une simple
  `string`). À la place, tester directement la plage de contrainte : valeur valide, trop courte,
  trop longue, vide — voir `test/CommonFieldValidator.test.ts`.

## Doc Riot officielle

`https://developer.riotgames.com/apis` est une SPA Vue.js illisible par un fetch simple. Utiliser
`scripts/fetch-riot-api-doc.ps1 -Api <slug>` (ex. `league-v4`, `tft-league-v1`) : il tape
l'endpoint interne `https://developer.riotgames.com/api-details/{slug}` (pas d'authentification
requise) et imprime un Markdown des DTO, en sauvegardant automatiquement un snapshot daté sous
`documentation/riot-api-snapshots/`. Toujours vérifier les champs contre un snapshot récent avant
de modifier une interface/un schéma Riot — et faire confiance à ce que la doc live retourne même
quand ça semble étrange (ex. `12AssistStreakCount`, champ réel de `ChallengesDto` malgré le chiffre
en tête de nom).

## Convention de tests (`test/*.test.ts`)

Chaque DTO testé par un validator doit couvrir, autant que c'est pertinent pour sa forme, ces
quatre scénarios :

1. **JSON brut valide** (non typé) — `const jsonObject = { ... }`, sans annotation. Simule une
   vraie réponse HTTP (`JSON.parse`), le scénario principal de cette lib.
2. **JSON brut invalide** (non typé) — champ manquant, mauvais type JS (`string` au lieu de
   `number`...), champ en trop (violation `.strict()`). Toujours non typé : `tsc` refuserait de
   compiler un objet mal formé assigné à l'interface, donc ces cas ne peuvent exister qu'en JSON
   non typé — ne pas essayer de les typer.
3. **JSON typé valide** — `const jsonObject: Interfaces.IX_vN = { ... };`. Même objet valide, mais
   annoté : vérifie en prime, à la compilation, que l'interface correspond au schéma. Ne coûte
   rien en réalisme : TypeScript s'efface à la compilation, Zod valide le même objet JS à
   l'exécution, typé ou non — donc aucune perte de couverture, juste un filet de sécurité gratuit
   en plus. Utiliser si possible une variante de contenu différente du cas non typé (champ
   optionnel présent/absent, sous-entité incluse ou non) plutôt que de dupliquer la même donnée.
4. **JSON typé invalide** — un champ dont la VALEUR viole une contrainte Zod (longueur, format,
   plage numérique...) alors que son TYPE TypeScript est correct (donc `tsc` accepte l'annotation,
   mais `validate()` échoue à l'exécution). N'existe que si le schéma a une contrainte de ce genre
   (ex. `puuid` a presque toujours un `.length(78)` — un `'tooShort'` reste un `string` valide pour
   `tsc`, donc typable). Démontre que Zod apporte une validation plus fine que le simple typage
   statique. Ne pas forcer ce cas s'il n'existe aucune contrainte exploitable sur le DTO.

Autres scénarios à couvrir quand le DTO s'y prête :
- **Sous-entité imbriquée invalide** : un DTO parent par ailleurs valide, sauf un enfant imbriqué
  qui viole une contrainte (ex. `LeagueListDTO.entries[].puuid` trop court). Si la violation ne
  touche qu'une valeur (pas la forme), le fixture parent entier peut rester typé — c'est l'un des
  meilleurs exemples du cas 4.
- **Propriété en trop** (`.strict()`) : toujours non typé (cas 2), `tsc` rejetterait l'excès de
  propriété sur un littéral typé.

Ne pas créer de test séparé qui ne sert qu'à "prouver" que l'interface et le schéma sont
synchronisés sans rien tester d'autre (pas de nouvelle donnée, pas de nouveau champ) : le typage
direct d'une fixture déjà pertinente (cas 1/3 ci-dessus) suffit, et la synchro est de toute façon
garantie à la source par le `satisfies z.ZodType<Interfaces.IX>` du fichier de schéma.

Exemple canonique (`test/ChampionValidator.test.ts`) :
```ts
describe('Has a valid ChampionInfo - Validate using validator', () => {

    test('Using an untyped JSON object, is valid', () => {
        const jsonObject = {
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result: any = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object, is valid', () => {
        const jsonObject: Interfaces.IChampionInfo_v3 = {
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result: any = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid ChampionInfo - Validate using validator', () => {

    // 10.5 est un `number` TS valide (l'interface ne peut pas exprimer "entier seulement") :
    // c'est le raffinement Zod `.int()`, pas le type statique, qui le rejette.
    test('Using a typed JSON object with a non-integer value for legacy maxNewPlayerLevel field, invalid data', () => {
        const jsonObject: Interfaces.IChampionInfo_v3 = {
            maxNewPlayerLevel: 10.5,
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result.success).toBe(false);
    });

});
```

## Commandes utiles

Voir `documentation/npm-scripts.md` pour la liste complète et l'état réel de chaque script npm.
En résumé :
- `npm test` — suite Jest complète (`cross-env NODE_OPTIONS=--experimental-vm-modules jest
  --coverage`).
- `npx tsc --noEmit` — vérification de types seule.
- `npx tsup --config tsup.config.ts` — build de production réel (ESM + CJS + `.d.ts`), c'est ce
  que la CI exécute (`build:tsup_pack`).

## Règles de travail

- Ne jamais commit/push/créer de branche sans confirmation explicite de l'utilisateur, action par
  action.
- Après tout travail délégué à un agent, vérifier `git status` (staged et unstaged) et diff
  `package.json`/`package-lock.json`/`CHANGELOG.md` — un agent peut ajouter des choses hors scope
  sans le mentionner dans son rapport.

# Plan — Renforcer la détection de doublons de noms dans `generateJsonSchema.cjs`

Contexte : revue de la PR #39 (génération des schémas Zod). Aucun doublon n'existe
aujourd'hui dans la config générée (`ts-to-zod.config.cjs`) — ce plan documente une
limite latente du script, à corriger avant qu'elle ne cause une collision silencieuse,
pas un bug actif.

## Constat

`scripts/generateJsonSchema.cjs` (lignes ~149-164) détecte les interfaces de même nom
dans des namespaces différents (ex. `ILeagueEntryDTO` présent dans `League`, `LeagueExp`
et `TFT_League`) et les renomme en préfixant le `moduleName` :

```js
const occurrences = config.reduce((acc, c) => {
  acc[c.name] = (acc[c.name] || 0) + 1;
  return acc;
}, {});

config.forEach(c => {
  if (occurrences[c.name] > 1) {
    c.name = `${c.moduleName}_${c.name}`;
  }
  delete c.moduleName;
});
```

Le comptage (`occurrences`) se fait **une seule fois, avant renommage**, sur le nom
court initial. Le nom **après** renommage (`${moduleName}_${name}`) n'est jamais
revérifié. Deux scénarios de collision silencieuse ne sont donc pas couverts :

1. **Collision entre un nom déjà préfixé et un renommage** : si une interface s'appelle
   déjà, par coïncidence, `League_LeagueEntrySchema` (nom court = `League_LeagueEntrySchema`,
   occurrence unique) et qu'une autre collision ailleurs produit un renommage qui aboutit
   exactement à ce même nom (`moduleName` = `League`, nom court = `LeagueEntrySchema`),
   les deux entrées de `ts-to-zod.config.cjs` se retrouvent avec un `name` identique
   sans qu'aucun avertissement ne soit émis.
2. **Collision entre deux renommages** : deux namespaces différents partageant à la
   fois le même nom court ET un `moduleName` qui se recoupe (peu probable avec la
   convention actuelle `<Module>/<version>/I<Nom>DTO.ts`, mais pas structurellement
   impossible si un futur module est ajouté avec un nom de dossier déjà utilisé comme
   préfixe ailleurs).

**Conséquence si ça se produit** : `ts-to-zod --config <name>` ne cible que la
première occurrence trouvée dans le fichier de config — la seconde entrée en collision
est silencieusement ignorée (aucun schéma généré pour elle, aucune erreur).

## Solution proposée

Ajouter une seconde passe de vérification **après** le renommage, avant l'écriture de
`ts-to-zod.config.cjs` :

```js
const finalOccurrences = config.reduce((acc, c) => {
  acc[c.name] = (acc[c.name] || 0) + 1;
  return acc;
}, {});

const stillColliding = Object.entries(finalOccurrences).filter(([, count]) => count > 1);
if (stillColliding.length > 0) {
  throw new Error(
    `Collision de noms après renommage (préfixe moduleName insuffisant) : ${stillColliding.map(([n]) => n).join(', ')}`
  );
}
```

Objectif : transformer une collision silencieuse en échec bruyant du script de
génération (`npm run generate:configFile`), détectable immédiatement en CI/local,
plutôt qu'un schéma manquant découvert bien plus tard.

## Portée

- Fichier concerné : `scripts/generateJsonSchema.cjs` uniquement.
- Aucun impact sur les schémas déjà générés (aucune collision actuelle).
- Pas de breaking change : ajoute une vérification, ne modifie aucun nom existant.

## Statut

Non démarré — accepté comme amélioration future (voir revue PR #39, 2026-12-27).

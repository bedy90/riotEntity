
# Note
`export class XYZ` : Cette syntaxe exporte explicitement la classe **XYZ**. Lors de l'importation, elle doit être importée sous le nom exact de XYZ.

`export default class XYZ` : Cette syntaxe exporte la classe **XYZ** en tant qu'élément par défaut. Lors de l'importation, elle peut être importée sous n'importe quel nom, car elle est l'élément par défaut exporté par le fichier

`export const XYZ` : Synxtaxe permet l'export d'un objet/variable **XYZ** pour qu'il soit utilisable ailleurs.

# Déclaration
    ! : assertion de non-nullabilité
    ? : propriété optionnelle, peut être "null" ou "undefined".

# Obtenir arborescensces
`tree /f > arb.txt`

# Valider le filePath git (case-senstive)
`git ls-files`

#  Rechercher les fichiers qui diffères aux niveau du Case-sentives
`git ls-files | sort /I | findstr /I /R /C:"\(.*\)\n\1"`

# consulter la config git
`git config core.ignorecase`
Windows : true

## Changer la valeur
`git config core.ignorecase false`

# Corriger les conflits
`git mv --cached NomFichier NomFICHIER`

# Gestion jest
npx jest --config jest.config.js

npx jest --clearCache

npx jest --config=jest.config.js --showConfig

# Fichier INDEX

Pour exporter une Interface, il faut utilisé `export type`
```ts
export type IAccountDTO = IAccountDTO_v1;
```

Pour exporter une classe, il faut utilisé `export const`
```ts
export const AccountValidator = AccountValidator_v1;
```

# NPM
`npm install --omit=optional`
        
## prune
**Fonction principale :** Supprime les packages « extraneous », c’est-à-dire présents dans le dossier node_modules mais non référencés dans le fichier package.json.
Cela permet d’alléger le projet et d’éviter que des dépendances inutiles, souvent oubliées ou obsolètes, traînent sur le serveur ou localement.

*Options utiles :*
- `--production`: Supprime les dépendances listées comme devDependencies, utile avant un déploiement en production.
- `--dry-run` : Affiche ce que la commande supprimerait sans rien effacer réellement.

Cette commande est recommandée après avoir retiré ou modifié des dépendances dans le package.json pour garder le projet propre.


## depcheck (a installé)
**depcheck** est un outil externe *(non inclus dans npm en natif)* qui analyse le code source pour repérer les dépendances non utilisées et celles qui sont utilisées sans être listées dans le package.json.

Pratique pour des audits de projet, il aide à identifier ce qui peut être supprimé ou ce qu’il pourrait manquer dans la configuration des dépendances.

Il signale les imports inutilisés, les modules jamais appelés ou des erreurs de déclaration.

*-*Usage typique en projet*
Il est courant de faire un audit avec depcheck pour repérer les dépendances superflues dans le code.

Ensuite, on peut exécuter npm prune pour supprimer physiquement les packages inutiles du dossier node_modules

# build
`tsc -p tsconfig.build.json`

npx ts-node --show-config

npx ts-node -r tsconfig-paths/register src/manual_test.ts

node --no-warnings --loader ts-node/esm scripts/generate-entities-clean.ts validator 

Possible de peut-être pouvoir ramener l'ancienne méthode `npx ts-node -P tsconfig.scripts.json scripts/generate-entities-clean.ts validator`
Mais il faut retirer le « .js » dans les imports

# Exportation

## Interface

**Note :** Les interfaces sont effacées au runtime, mais accessibles via les fichiers `.d.ts` générés

Exportation d'une interface
```ts
export interface IUser {

}
```

Exportation d'une interface pour qu'elle soit disponible dans d'autre module
```ts
export type IUser {

}
```

## Classe

Export : `export class` permet d’exporter la classe.


### Autre info
module `NodeNext` (ou `Node16`) comprends
 - modules CommonJS (require/module.exports) 
 - modules ES Modules (import/export). 


 `NodeNext` pour avoir le code le plus a jour.
 
 ```
"target": "es2022", // Ou "esnext" si vous êtes très à jour
    "moduleResolution": "NodeNext", // Très important d'ajouter ceci aussi
 ```

 ## Clean Cache JEST
 npx jest --clearCache

 ### Problmatique extension .js
 Changer vos imports dans les fichiers TS pour ne pas mettre .js

    En mode "module": "NodeNext", TypeScript vous oblige à mettre .js dans les imports.
    Mais si vous enlevez .js, la compilation échoue.
    Vous pouvez essayer "module": "ESNext" et "moduleResolution": "node" dans tsconfig.json pour assouplir ça, mais ce n’est pas garanti.



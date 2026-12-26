/**
 * Ce script NE GÉNÈRE AUCUN SCHÉMA. Il scanne `src/interface/**\/I*.ts` et produit uniquement la
 * config multi-fichiers (`name`/`input`/`output` par interface) consommée par `ts-to-zod --all`,
 * qui est l'outil qui génère réellement les schémas Zod. Voir `documentation/plan/plan-generation-zod-2026-12-21.md`,
 * Groupe 2, pour le détail des contraintes de `ts-to-zod` (deux passages obligatoires via
 * `npm run generate:zod`, `ts-to-zod.config.cjs` qui doit rester à la racine, etc.).
 */
const path = require('path');
const fs = require('fs');
const ts = require('typescript');

/**
 * Une interface exportée sans aucun membre PROPRE ET sans `extends` (ex. un DTO marqué
 * `@NotImplemented`, tous ses champs commentés en attendant une implémentation) ne peut pas
 * produire de schéma Zod comparable au type TS : `ts-to-zod` infère `Record<string, never>` pour
 * un objet vide, qui n'est jamais structurellement compatible avec un type d'interface `{}` lors
 * de la validation embarquée. On exclut donc ces fichiers de la config plutôt que de générer un
 * schéma qui échouera toujours.
 *
 * Ne pas confondre avec les coquilles `extends Common.X_Global {}` (héritage cross-fichier,
 * voir `documentation/plan/audit-groupe1-contraintes-2026-12-21.md` §1.3) : celles-là ONT des champs
 * réels (hérités) — voir `hasEmptyExtendsOfCommonGlobal` ci-dessous pour leur traitement, décidé
 * au Groupe 5.
 */
function hasEmptyExportedInterface(filePath) {
    const sourceText = fs.readFileSync(filePath, 'utf8');
    const sourceFile = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true);
    let found = false;
    let isEmpty = false;
    sourceFile.forEachChild(node => {
        if (ts.isInterfaceDeclaration(node) &&
            node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) {
            found = true;
            isEmpty = node.members.length === 0 && !node.heritageClauses;
        }
    });
    return found && isEmpty;
}

/**
 * Décision Groupe 5 : une interface exportée sans aucun membre PROPRE mais qui `extends` un
 * unique `Interfaces.Common.X_Global` (ex. `ILeagueEntryDTO_v4 extends Interfaces.Common.ILeagueEntryDTO_Global {}`)
 * est une pure coquille — elle n'ajoute structurellement rien à valider au-delà de ce que
 * l'entrée Common correspondante valide déjà. `ts-to-zod` ne résout pas l'héritage TS cross-fichier
 * pour ces cas (il produit un fichier de sortie vide, sans schéma exporté), donc on les exclut de
 * la config plutôt que de générer un fichier inutile. Le schéma réel (`src/schema/**`) réutilise
 * directement le schéma Common sous-jacent pour ces interfaces (voir
 * `src/schema/Common/*Schema_Global.ts`) : rien n'est perdu, la validation de ces champs reste
 * couverte par l'entrée Common elle-même.
 */
function hasEmptyExtendsOfCommonGlobal(filePath) {
    const sourceText = fs.readFileSync(filePath, 'utf8');
    const sourceFile = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true);
    let matched = false;
    sourceFile.forEachChild(node => {
        if (ts.isInterfaceDeclaration(node) &&
            node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword) &&
            node.members.length === 0 &&
            node.heritageClauses?.length === 1 &&
            node.heritageClauses[0].types.length === 1) {
            const extendsText = node.heritageClauses[0].types[0].expression.getText(sourceFile);
            matched = /^Interfaces\.Common\.\w+_Global$/.test(extendsText);
        }
    });
    return matched;
}

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat && stat.isDirectory()) {
        results = results.concat(walk(filePath));
      } else if (file.endsWith('.ts') && file.startsWith('I')) {
        results.push(filePath);
      }
    });
    return results;
  }
  
  const baseDir = path.resolve(__dirname, '..');
  const interfaceDir = path.resolve(baseDir, 'src', 'interface');
  const allInterfaceFiles = walk(interfaceDir);
  const skippedEmpty = allInterfaceFiles.filter(hasEmptyExportedInterface);
  if (skippedEmpty.length > 0) {
    console.log(`Interfaces vides ignorées (pas de schéma généré, @NotImplemented) :\n - ${skippedEmpty.map(f => path.relative(interfaceDir, f)).join('\n - ')}`);
  }
  const skippedCommonAlias = allInterfaceFiles.filter(f => !skippedEmpty.includes(f) && hasEmptyExtendsOfCommonGlobal(f));
  if (skippedCommonAlias.length > 0) {
    console.log(`Coquilles extends Common.*_Global ignorées (couvertes par le schéma Common, voir Groupe 5) :\n - ${skippedCommonAlias.map(f => path.relative(interfaceDir, f)).join('\n - ')}`);
  }
  const skipped = [...skippedEmpty, ...skippedCommonAlias];
  const interfaces = allInterfaceFiles
    .filter(f => !skipped.includes(f))
    .map(f => path.relative(interfaceDir, f));

  // const moduless = fs.readdirSync(interfaceDir).filter(f => fs.statSync(path.join(interfaceDir, f)).isDirectory());
  
  const config = interfaces.map(f => {
    // extraire module et version à partir du path type Account/v1/IAccountDTO.ts
    const parts = f.split(path.sep);
    const moduleName = parts[0];

    let version = parts[1];
    let fileName = "";
    let shortFileName = "";
    let data = {};

    if (version.startsWith("v")) {
      fileName = parts[2].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema.zod.ts');
      shortFileName =  parts[2].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema');

      data = {
        name: shortFileName,
        moduleName,
        input: 'src/interface/' + f.replace(/\\/g, '/'),
        output:  `generate/schema/${moduleName}/${version}/${fileName}`
      };

    } else  {
      // Shared
      version = '';
      fileName = parts[1].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema.zod.ts');
      shortFileName =  parts[1].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema');

      data = {
        name: shortFileName,
        moduleName,
        input: 'src/interface/' + f.replace(/\\/g, '/'),
        output:  `generate/schema/${moduleName}/${fileName}`
      };
    }
   
    // AccountSchema_v1
    // let data = {
    //   // name: `${moduleName}_${version}_${fileName}`,
    //   name: shortFileName,
    //   // input: '../src/interface/' + f.replace(/\\/g, '/'),
    //   // output:  `../generate/schema/${moduleName}/${version}/${fileName}`
    //   input: 'src/interface/' + f.replace(/\\/g, '/'),
    //   output:  `generate/schema/${moduleName}/${version}/${fileName}`
    // };

    return data;
  });

  // Plusieurs namespaces déclarent une interface du même nom (ex. ILeagueEntryDTO dans
  // League/LeagueExp/TFT_League) : la coïncidence de nom entraîne un `name` de config dupliqué,
  // qui empêche `ts-to-zod --config <name>` de cibler la bonne entrée (il ne trouve que la
  // première occurrence). On ne renomme que les entrées réellement en collision, en préfixant par
  // le namespace, pour garder des noms courts partout ailleurs.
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

  // fs.writeFileSync(path.join(baseDir, 'scripts', 'ts-to-zod.config.json'), JSON.stringify(config, null, 2));
  // console.log('Config generated in scripts/ts-to-zod.config.json');

  const configContent = `/**
  * ts-to-zod configuration.
  *
  * Ce fichier DOIT rester à la racine du repo : ts-to-zod résout "input"/"output" relativement au
  * cwd du processus qui l'exécute (join(process.cwd(), input)), pas à l'emplacement de ce fichier.
  * Il faut donc lancer "ts-to-zod" depuis la racine pour que ces chemins soient valides.
  *
  * @type {import("ts-to-zod").TsToZodConfig}
  */
 module.exports = ${JSON.stringify(config, null, 2)};
 `;

  fs.writeFileSync(path.join(baseDir, 'ts-to-zod.config.cjs'), configContent);
  console.log('Config generated in ts-to-zod.config.cjs (racine)');
// 2025-09-27 : Revised
const fs = require('fs');
const path = require('path');
const packageJson = require('../package.json');

// Faire une copie du package.json
const prodPackage = { ...packageJson };

const buildDir = path.join(__dirname, '..', 'build');
const filePath = path.join(buildDir, 'package.json');

// Garde-fou : build:full (tsc seul) ne produit que l'ESM (.js) — pas de .cjs/.d.cts.
// Publier ce build-là casserait require() pour les consommateurs CommonJS. On
// vérifie donc que le build dual-format (tsup, via build:tsup_pack_rim) a bien
// tourné avant d'écrire un package.json qui référence des fichiers .cjs/.d.cts.
const requiredFiles = ['index.js', 'index.cjs', 'index.d.ts', 'index.d.cts', 'riotentity.js', 'riotentity.cjs', 'riotentity.d.ts', 'riotentity.d.cts'];
const missingFiles = requiredFiles.filter((file) => !fs.existsSync(path.join(buildDir, file)));
if (missingFiles.length > 0) {
  console.error('(PROD) package.json non généré : fichier(s) manquant(s) dans build/ :', missingFiles.join(', '));
  console.error('Le build dual-format (CJS + ESM) est requis. Lancez « npm run build:tsup_pack_rim » (pas build:full) avant build:package.');
  process.exit(1);
}

// Supprimer les devDependencies
delete prodPackage.devDependencies;

// Réécrit récursivement tous les chemins "./build/..." en "./..." (les exports
// sont maintenant imbriqués par condition : import/require -> types/default)
function rewriteBuildPaths(node) {
  if (typeof node === 'string') {
    return node.replace('/build/', '/');
  }
  if (typeof node === 'object' && node !== null) {
    for (const key in node) {
      node[key] = rewriteBuildPaths(node[key]);
    }
  }
  return node;
}

if (prodPackage.exports) {
  prodPackage.exports = rewriteBuildPaths(prodPackage.exports);
}

// Autres modifications souhaitées, par exemple :
prodPackage.scripts = {
  start: 'node index.cjs',
};

prodPackage.main = 'index.cjs';
prodPackage.module = 'index.js';
prodPackage.types = 'index.d.ts';
prodPackage.files = ['**', 'changelog.md', 'readme.md'];

// Créer le fichier s'il n'existe pas
try {
  fs.openSync(filePath, 'a+');
} catch (e) {
  console.error('Erreur lors de la création du fichier (PROD) package.json :', e);
  process.exit(1);
}

try {
  // Écrire le package-prod.json
  fs.writeFileSync(filePath, JSON.stringify(prodPackage, null, 2), 'utf8');
  console.log('(PROD) package.json généré avec succès dans le répertoire build');
} catch (e) {
  console.error('Erreur lors de la sauvegarde du fichier (PROD) package.json :', e);
  process.exit(1);
}

try {
  fs.existsSync(filePath);
  console.log('Le fichier « build/package.json » existe.');
} catch (e) {
  console.error('Erreur lors de la validation du fichier (PROD) package.json :', e);
  process.exit(1);
}

// Copie des fichiers MD
try {
  let destinationFolder = path.join(__dirname, '..', 'build', 'README.md');
  let markdownFile = path.join(__dirname, '..', 'README.md');
  fs.copyFileSync(markdownFile, destinationFolder);
  fs.existsSync(markdownFile);
  console.log('Copie du fichier « README.md ».');

  destinationFolder = path.join(__dirname, '..', 'build', 'CHANGELOG.md');
  markdownFile = path.join(__dirname, '..', 'CHANGELOG.md');
  fs.copyFileSync(markdownFile, destinationFolder);
  fs.existsSync(markdownFile);
  console.log('Copie du fichier « CHANGELOG.md ».');

} catch (e) {
  console.error('Erreur lors de la copie des fichiers Markdown :', e);
  process.exit(1);
}

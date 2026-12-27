/**
 * Point d'entrée unique pour la génération des schémas Zod via `ts-to-zod --all`.
 *
 * Nécessaire car `ts-to-zod --all`, sur ce repo (93 entrées de config), a trois contraintes
 * structurelles confirmées (voir `documentation/plan/plan-generation-zod-2026-12-21.md`, Groupe 2) :
 *   1. Il ne crée pas les dossiers de sortie (`fs/promises.writeFile` échoue en ENOENT) — il faut
 *      les pré-créer.
 *   2. L'étape de validation de CHAQUE config relit le fichier de sortie de TOUTES les autres
 *      configs du tableau (`ioMappings` est calculé une fois pour tout le fichier de config, pas
 *      par entrée) — donc à froid, aucune config ne peut être validée tant que les autres n'ont pas
 *      déjà leur fichier de sortie sur disque. Un premier passage `--skipValidation` est donc
 *      obligatoire avant le passage validé.
 *   3. Le flag CLI `--skipValidation` est global (toutes les entrées ou aucune) : il NE respecte PAS
 *      le champ `skipValidation: true` déclaré sur une entrée individuelle de
 *      `ts-to-zod.config.cjs` (confirmé en lisant `node_modules/ts-to-zod/lib/cli.js` : la tâche de
 *      validation n'est conditionnée que par `flags.skipValidation`, jamais par `fileConfig`).
 *      Certaines entrées (enum importé d'un autre fichier référencé dans l'interface — voir la note
 *      en tête de `ts-to-zod.config.cjs`) ne passeront JAMAIS cette validation, quel que soit le
 *      schéma écrit : on les exclut donc manuellement de la passe 2, entrée par entrée.
 *
 * Exécuter depuis la racine du repo (`npm run generate:zod`) : `ts-to-zod` résout `input`/`output`
 * du config relativement au `cwd` du processus, pas à l'emplacement du fichier de config.
 */
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');

const baseDir = path.resolve(__dirname, '..');
const config = require(path.join(baseDir, 'ts-to-zod.config.cjs'));

const outputDirs = new Set(config.map(c => path.dirname(path.join(baseDir, c.output))));
for (const dir of outputDirs) {
    fs.mkdirSync(dir, { recursive: true });
}
console.log(`[generate:zod] ${outputDirs.size} dossiers de sortie prêts.`);

function run(label, args) {
    console.log(`[generate:zod] ${label}...`);
    const result = spawnSync('npx', ['ts-to-zod', ...args], {
        cwd: baseDir,
        stdio: 'inherit',
        shell: true,
    });
    if (result.status !== 0) {
        console.error(`[generate:zod] Échec pendant "${label}" (code ${result.status}).`);
        process.exit(result.status ?? 1);
    }
}

const skipEntries = config.filter(c => c.skipValidation);
const validatedEntries = config.filter(c => !c.skipValidation);

run('Passage 1/2 — génération sans validation (toutes les entrées)', ['--all', '--skipValidation']);

console.log(`[generate:zod] Passage 2/2 — validation entrée par entrée (${validatedEntries.length}/${config.length}, ${skipEntries.length} exclue(s))...`);
for (const entry of validatedEntries) {
    run(`  validation : ${entry.name}`, ['--config', entry.name]);
}
if (skipEntries.length > 0) {
    console.log(`[generate:zod] Non validées (limitation ts-to-zod sur type importé, voir ts-to-zod.config.cjs) : ${skipEntries.map(e => e.name).join(', ')}`);
}

console.log('[generate:zod] Terminé.');

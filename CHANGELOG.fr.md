# Journal des modifications

Tous les changements notables apportés à ce projet seront documentés dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/)
et ce projet respecte le [Semantic Versioning](https://semver.org/lang/fr/).

où :

* `YEAR` = `MAJOR` : représente la version majeure, incrémentée chaque année
* `MONTH` = `MINOR` : représente la version mineure, incrémentée chaque mois
* `PATCH` : représente le correctif, incrémenté pour chaque correction de bug ou changement mineur

Cette approche permet de suivre les changements et mises à jour du projet dans le temps.

<details>
  <summary><strong>Principes directeurs</strong></summary>
- Les changelogs sont destinés aux humains, pas aux machines.
- Il devrait y avoir une entrée pour chaque version.
- Les mêmes types de changements doivent être regroupés.
- Les versions et sections doivent être liables (ancres).
- La dernière version apparaît en premier.
- La date de publication de chaque version est affichée.
- Mentionner si le projet suit le Semantic Versioning.

</details>

<details>
  <summary><strong>Types de changements</strong></summary>

Les entrées du changelog sont classées selon les libellés suivants _(d'après [keep-a-changelog](http://keepachangelog.com/)_) :
- `Ajouté` pour les nouvelles fonctionnalités.
- `Modifié` pour les changements dans les fonctionnalités existantes.
- `Déprécié` pour les fonctionnalités bientôt supprimées.
- `Supprimé` pour les fonctionnalités désormais supprimées.
- `Corrigé` pour toute correction de bug.
- `Sécurité` en cas de vulnérabilités.

</details>

## [2026.1.2] - 2026-12-27
<details>
  <summary>Version 2026.1.2</summary>

### Ajouté
- Génération des schémas et validateurs Zod (via `ts-to-zod`) pour Clash, Match, TFT, LOL Challenges/Status, Spectator et les types Common partagés, en remplacement de l'ancien générateur maison
- Labels GitHub (`area:interface`, `area:schema`, `area:validator`, `area:generator`, `area:declaration`) et règles de labeler correspondantes pour les nouvelles zones
- Build du package en double format CommonJS + ESM (`tsup`), devenu l'étape de build officielle avant publication npm, avec des `exports` conditionnels et un garde-fou vérifiant la présence des fichiers `.cjs`/`.d.cts`

### Modifié
- **Changement majeur (breaking) :** le champ `main` du package pointe désormais vers le build CommonJS (`build/index.cjs`) au lieu de l'ancien build ESM (`build/index.js`) ; un consommateur qui lit `main` directement (en ignorant `exports`) chargera désormais le build CJS plutôt que l'ESM
- Enrichissement des interfaces DTO de contraintes de validation pour piloter la génération Zod
- Mise à jour de `ts-to-zod` (3 → 5) et `ts-morph` (25 → 28)
- Adoption du workflow partagé de l'organisation `pr-analysis.yml` (sécurité/qualité/labeler) pour la validation des PR ; lint et build restent des jobs bloquants locaux ; l'ancien workflow de validation PR custom est archivé (désactivé, conservé pour référence)
- Réorganisation de `documentation/` en `plan/` et `plan/completed`
- Mise à jour du README et retrait de la documentation validator obsolète

### Corrigé
- Retrait d'une branche d'erreur morte sur les champs optionnels dans les schémas générés
- Correction de la grammaire des messages par défaut de la map d'erreur Zod globale (`not a/an <type>`), et arrêt de l'écrasement silencieux d'une configuration `customError` déjà définie par une application hôte
- Correction du format de `labels.yml` (map → liste) requis par la fusion du workflow partagé

### Supprimé
- L'ancien générateur maison de schémas/validateurs (code mort), remplacé par `ts-to-zod`

### Sécurité
- Mise à jour de l'écosystème `jest` (29 → 30) et de `jest-junit` (16 → 17), corrigeant une vulnérabilité modérée `npm audit` dans `uuid`

</details>

## [2026.1.1] - 2026-12-20
<details>
  <summary>Version 2026.1.1</summary>

### Modifié
- Restructuration du pipeline de génération des scripts (découpage de `scripts/common.ts` en `commonTypes`/`commonUtils`, isolation du système de modules `scripts/` en CommonJS, suppression du générateur mort `generate-entities.ts`)
- Mise à jour des chemins d'import et de la documentation des scripts npm
- Réorganisation de la documentation interne (`documentation/`, `management/`)
- Ajout du sous-module `shared-agent-rules` (commandes Claude Code / Antigravity)
- Ajout d'un plan pour les mises à jour de dépendances différées (ts-morph, etc.)

### Corrigé
- Extension `.js` manquante dans `League/index.ts` (validator)
- Fall-through de switch dans `generate-entities`

### Sécurité
- Suppression de la dépendance `eslint-define-config` et mise à jour du lockfile suite à l'attaque de la chaîne d'approvisionnement npm « Shai-Hulud »
- Renommage de la variable de jeton npm (`GITHUB_TOKEN` → `GITHUB_PWA_TOKEN`) dans `.npmrc.exemple`

</details>

## [2025.1.3] - 2025-09-11
<details>
  <summary>Version 2025.1.3</summary>

### Ajouté
- Action composite GitHub
- Modèle d'audit / processus de script

### Modifié
- Explication du fonctionnement du `Semantic Versioning` en YYYY.MM.patch
- Correction de Zod, schema, validator après mise à jour du package

### Corrigé
- Publication automatique lors d'une release
- Publication manuelle du package alpha

### Sécurité
 - Mise à jour d'un package obsolète

</details>

## [2025.1.2] - 2025-09-01
<details>
  <summary>Version 2025.1.2</summary>

### Ajouté
 - Test Jest
 - Ajout du Schema et validator pour Summoner, League, Account, Champion et ChampionMastery

### Modifié
- Révision des structures d'interface le 9 septembre

### Corrigé
 - Ajustement PROD pour l'action de déploiement Github.

 ### Supprimé

</details>

## [2025.1.1] - 2025-04-21
<details>
  <summary>Version 2025.1.1</summary>

### Ajouté
- Préparation du système zod pour schema et validator

### Modifié
- Mise à jour des dépendances
- Révision des structures d'interface le 25 mai
- Fichier de configuration Eslint

### Corrigé
 - Ajustement de l'action de déploiement Github.
 - Transformation du projet en modules Node ESM

</details>

## [2024.6.1] - 2024-06-15
<details>
  <summary>Version 2024.6.1</summary>

### Ajouté

- En-tête JDOC ajouté aux interfaces
- Interface globale ajoutée pour l'héritage d'interface
- Générateur d'index par namespace/version ajouté pour les interfaces.
- Ajout d'un générateur de classes d'entités basé sur namespace/version, à partir de la structure d'interface.
- Ajout d'un générateur d'index par namespace/version pour les classes d'entités.

### Modifié
- Révision des structures d'interface le 25 mai

### Corrigé
- Ajustement de l'action de déploiement Github.
</details>

## [2024.5.2] - 2024-05-20
<details>
  <summary>Version 2024.5.2 alpha</summary>

### Ajouté
- Correction du nom d'interface, nom de classe, nom de validation

### Modifié
 - Compilation du package pour retirer le dossier « build » des archives tarball

### Corrigé
- ESLINT ajouté pour nettoyer le code
</details>


## [2024.2.1] - 2024-02-11
<details>
  <summary>Version 2024.2.1 alpha</summary>

### Ajouté
- Mise en place d'un système de namespace
- Séparation des fichiers en 3 regroupements distincts (Interface, Entities, Validator)

### Corrigé
- ESLINT ajouté pour nettoyer le code

## [2024.1.1] - 2024-01-21
- Démarrage du projet, premier commit
- Tout League of Legends dans les DTO Teamfight Tactics.
  
**Breaking Changes**
- Ajout de l'interface pour AccountDTO, SummonerDTO et LeagueEntryDTO

**Changements non cassants**

</details>

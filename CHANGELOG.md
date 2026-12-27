# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

where:

* `YEAR` = `MAJOR` : represents the major version, incremented every year
* `MONTH` = `MINOR` : represents the minor version, incremented every month
* `PATCH` : represents the patch version, incremented for each bug fix or minor change

This approach allows us to track changes and updates to the project over time.

<details>
  <summary><strong>Guiding Principles</strong></summary>
- Changelogs are for humans, not machines.
- There should be an entry for every single version.
- The same types of changes should be grouped.
- Versions and sections should be linkable.
- The latest version comes first.
- The release date of each versions is displayed.
- Mention whether you follow Semantic Versioning.

</details>

<details>
  <summary><strong>Types of changes</strong></summary>

Changelog entries are classified using the following labels _(from [keep-a-changelog](http://keepachangelog.com/)_):
- `Added` for new features.
- `Changed` for changes in existing functionality.
- `Deprecated` for soon-to-be removed features.
- `Removed` for now removed features.
- `Fixed` for any bug fixes.
- `Security` in case of vulnerabilities.

</details>

## [2026.1.2] - 2026-12-27
<details>
  <summary>Version 2026.1.2</summary>

### Added
- Zod-based schema and validator generation (via `ts-to-zod`) for Clash, Match, TFT, LOL Challenges/Status, Spectator and the shared Common types, replacing the previous custom generator
- GitHub labels (`area:interface`, `area:schema`, `area:validator`, `area:generator`, `area:declaration`) and matching labeler rules for the new areas
- Dual-format CommonJS + ESM package build (`tsup`), now the official build step before npm publish, with conditional `exports` and a build guard ensuring the `.cjs`/`.d.cts` files are present

### Changed
- **BREAKING:** the package's `main` field now points to the CommonJS build (`build/index.cjs`) instead of the previous ESM build (`build/index.js`); a consumer reading `main` directly (bypassing `exports`) will now load the CJS build instead of ESM
- Enriched DTO interfaces with validation constraints to drive the Zod generation
- Upgraded `ts-to-zod` (3 → 5) and `ts-morph` (25 → 28)
- Adopted the organization's shared `pr-analysis.yml` workflow (security/quality/labeler) for PR validation; lint and build remain local blocking jobs; the previous custom PR workflow is archived (disabled, kept for reference)
- Reorganized `documentation/` into `plan/` and `plan/completed`
- Updated the README and removed outdated validator documentation

### Fixed
- Removed a dead error branch on optional fields in generated schemas
- Corrected grammar in the global Zod error map's default messages (`not a/an <type>`), and stopped it from silently overriding a host application's own `customError` configuration
- Fixed the `labels.yml` format (map → list) required by the shared workflow's label merge

### Removed
- The custom schema/validator generator (dead code), replaced by `ts-to-zod`

### Security
- Upgraded the `jest` ecosystem (29 → 30) and `jest-junit` (16 → 17), fixing a moderate `npm audit` vulnerability in `uuid`

</details>

## [2026.1.1] - 2026-12-20
<details>
  <summary>Version 2026.1.1</summary>

### Changed
- Restructured the scripts generation pipeline (split `scripts/common.ts` into `commonTypes`/`commonUtils`, isolated the `scripts/` module system in CommonJS, removed the dead `generate-entities.ts` generator)
- Updated import paths and npm scripts documentation
- Reorganized internal documentation (`documentation/`, `management/`)
- Added the `shared-agent-rules` submodule (Claude Code / Antigravity commands)
- Added a plan for deferred dependency updates (ts-morph, etc.)

### Fixed
- Missing `.js` extension in `League/index.ts` (validator)
- Switch fall-through in `generate-entities`

### Security
- Removed the `eslint-define-config` dependency and updated the lockfile following the "Shai-Hulud" npm supply-chain attack
- Renamed the npm token variable (`GITHUB_TOKEN` → `GITHUB_PWA_TOKEN`) in `.npmrc.exemple`

</details>

## [2025.1.3] - 2025-09-11
<details>
  <summary>Version 2025.1.3</summary>

### Added
- GitHub composite action
- Audit template / script process

### Changed
- Explanation of how `Semantic Versioning` works in YYYY.MM.patch
- Fix Zod, schema, validator after package updated

### Fixed
- Automatic publishing on release
- Manual publishing of alpha package

### Security
 - Update outdated package

</details>

## [2025.1.2] - 2025-09-01
<details>
  <summary>Version 2025.1.2</summary>

### Added
 - Jest test
 - Add Schema and validator for Summoner, League, Account, Champion and ChampionMastery

### Changed
- Revision of interface structures on September 9

### Fixed
 - PROD adjustment for Github deployment action.

 ### Removed

</details>

## [2025.1.1] - 2025-04-21
<details>
  <summary>Version 2025.1.1</summary>

### Added
- Prepare zod system for schema and validator

### Changed
- Update dependencies
- Revision of interface structures on May 25
- Eslint config file

### Fixed
 - Adjustment in the Github deployment action.
 - Transform project in Node modules ESM

</details>

## [2024.6.1] - 2024-06-15
<details>
  <summary>Version 2024.6.1</summary>

### Added

- JDOC header added to interfaces
- Global interface added for interface inheritance
- Index generator by namespace/version added for interfaces.
- Added a namespace/version-based entity class generator based on the interface structure.
- Added a namespace/version index generator for entity classes.

### Changed
- Revision of interface structures on May 25

### Fixed
- Adjustment in the Github deployment action.
</details>

## [2024.5.2] - 2024-05-20
<details>
  <summary>Version 2024.5.2 alpha</summary>

### Added
- Fix Interface name, Class name, Validation Name

### Changed
 - Package compilation for remove « build » folder on tarball archives

### Fixed
- ESLINT added to clean up code
</details>


## [2024.2.1] - 2024-02-11
<details>
  <summary>Version 2024.2.1 alpha</summary>

### Added
- Implementation of a namespace system
- Separation of files into 3 distinct groupings (Interface, Entities, Validator)

### Fixed
- ESLINT added to clean up code

## [2024.1.1] - 2024-01-21
- Project starting, first commit
- All league of legend dans Teamfight Tactics DTO.
  
**Breaking Changes**
- Add interface for AccountDTO, SummonerDTO and LeagueEntryDTO

**Non-breaking changes**

</details>
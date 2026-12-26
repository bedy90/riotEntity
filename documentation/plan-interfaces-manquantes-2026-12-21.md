# Plan — Interfaces manquantes du catalogue Riot Games API

Contexte : en vérifiant le plan de génération Zod (`plan-generation-zod-2026-12-21.md`), on a
comparé l'inventaire réel des interfaces du catalogue officiel
([developer.riotgames.com/apis](https://developer.riotgames.com/apis), 32 entrées confirmées en
lisant la page) à ce qui existe dans `src/interface/` (17 namespaces). `RiotEntity` couvre, en
intention, **tous** les produits Riot (League of Legends, TFT, Valorant, Legends of Runeterra,
Riftbound) — pas seulement LoL/TFT. **16 interfaces officielles n'ont aujourd'hui aucun fichier
`src/interface/**` du tout** : ce n'est pas un manque de schéma (sujet du plan Zod), c'est un manque
en amont — l'interface elle-même n'existe pas encore.

**Limite constatée, importante pour la suite** : la page `/apis` est une application JS qui rend les
tables de champs DTO (nom/type/description) **côté client** — confirmé en testant plusieurs URLs
(`/apis#tournament-v5`, `/apis/tournament-v5`) : aucune n'expose de table de champs en HTML brut, et
aucune donnée JSON structurée n'est intégrée dans la page pour un fetch simple. Sans outil de
navigateur (rendu JS) disponible dans cet environnement, **le détail champ par champ ne peut pas
être extrait automatiquement**. Il faudra soit une extraction manuelle (ouvrir la page, déplier
l'interface, copier/coller le contenu ici), soit un futur environnement avec un outil de navigateur.

**Objectif de ce plan** : ne pas perdre la liste et son état des lieux, pour y revenir plus tard
sans redevoir refaire l'inventaire depuis zéro.

---

## Inventaire des 16 interfaces manquantes

### League of Legends (3)

| Interface | Ce qui est confirmé (via `/docs/lol`, contenu statique) | Détail DTO |
|---|---|---|
| `tournament-v5` | Endpoints `/lol/tournament/v5/providers`, `lobby-events/by-code/{tournamentCode}` ; permet enregistrement provider/tournoi, génération de codes, callbacks serveur | ❌ non vérifié (DTO rendu en JS) |
| `tournament-stub-v5` | Même forme que `tournament-v5`, environnement bac à sable (pas d'organisation approuvée requise) | ❌ non vérifié |
| `lol-rso-match-v1` | Variante de Match-V5 authentifiée par RSO (jeton utilisateur, pas clé API) — absente de `/docs/lol`, trouvée seulement nommée sur `/apis` | ❌ non vérifié |

### Legends of Runeterra (5)

| Interface | Détail |
|---|---|
| `lor-match-v1` | Historique de parties par puuid | ❌ non vérifié |
| `lor-ranked-v1` | Classements | ❌ non vérifié |
| `lor-status-v1` | Statut plateforme | ❌ non vérifié |
| `lor-deck-v1` | Deck du joueur (RSO) | ❌ non vérifié |
| `lor-inventory-v1` | Inventaire de cartes (RSO) | ❌ non vérifié |

### VALORANT (7)

| Interface | Endpoint confirmé (via `/docs/valorant`, table statique) | Détail DTO |
|---|---|---|
| `val-match-v1` | `/val/match/v1/matches/{matchId}`, `/matchlists/by-puuid/{puuid}`, `/recent-matches/by-queue/{queue}` | ❌ non vérifié |
| `val-ranked-v1` | `/val/ranked/v1/leaderboards/by-act/{actId}` | ❌ non vérifié |
| `val-console-match-v1` | équivalent console de `val-match-v1` | ❌ non vérifié |
| `val-console-ranked-v1` | équivalent console de `val-ranked-v1` | ❌ non vérifié |
| `val-content-v1` | `/val/content/v1/contents` (actes, maps, personnages…) | ❌ non vérifié |
| `val-status-v1` | `/val/status/v1/platform-data` | ❌ non vérifié |
| `val-accolades-v1` | Non trouvé sur `/docs/valorant` — nommé seulement sur `/apis` | ❌ non vérifié |

### Riftbound (1)

| Interface | Détail |
|---|---|
| `riftbound-content-v1` | Produit trop récent (jeu de cartes 2025-2026) — aucune connaissance fiable, même générale ; rien de vérifié ni de connu actuellement |

> Pour mémoire, `account-v1` (tagué "Riftbound RSO" sur `/apis`) est déjà couvert par le namespace
> `Account` existant — partagé entre produits, pas une interface manquante.

---

## Étapes pour reprendre ce travail plus tard

1. **Extraction manuelle** : ouvrir `developer.riotgames.com/apis`, déplier chaque interface listée
   ci-dessus, copier/coller son contenu (endpoints + DTO : nom/type/description par champ) dans la
   conversation. À faire par groupe de produit, pas forcément les 16 d'un coup.
2. **Création de l'interface** : une fois le contenu collé et confirmé fiable, créer le fichier
   `src/interface/<Namespace>/<version>/I<Nom>DTO.ts` en suivant la convention déjà en place
   (`@namespace`, `@version`, `@strict`, tags JSDoc par propriété — voir
   `documentation/JSDocTag.md` et le Groupe 1 du plan Zod pour la distinction contrainte officielle
   vs empirique).
3. **Suite normale du pipeline** : une fois l'interface créée, elle entre dans le périmètre du plan
   Zod (`plan-generation-zod-2026-12-21.md`, Groupe 5) comme n'importe quel autre namespace sans
   schéma — génération + tests.
4. **Décider du périmètre produit par produit** : rien n'oblige à tout faire en un bloc — Valorant,
   LOR et Riftbound sont des produits distincts de League of Legends/TFT ; l'ordre de priorité reste
   à définir (pas tranché dans ce plan).

## Hors scope / non tranché ici

- Priorité entre les 4 groupes (LoL restant, LOR, Valorant, Riftbound) — à décider plus tard.
- Toute écriture dans Azure Boards (WIT) pour ce sujet — pas demandée pour l'instant, ce fichier est
  seulement un aide-mémoire local.

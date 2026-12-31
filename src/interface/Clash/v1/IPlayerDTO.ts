import { Declarations } from '../../../index.js';

/**
 * Interface IPlayerDTO
 *
 * @namespace Clash
 * @version v1
 * @name IPlayerDTO
 * @prefix Clash_
 * @strict
 */
export interface IPlayerDTO_v1 {
     /**
     * Player Universal Unique Identifier.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois) ; `position`/`role`
     * ci-dessous référencent déjà des types importés, d'où `ts-to-zod.config.cjs`, entrée
     * `PlayerSchema`, `skipValidation: true`.
     */
    puuid: Declarations.Puuid;

    /**
     * Team Universal Unique Identifier. Only included if the player is on a team.
     * Value only if « clash/v1players/by-puuid »
     */
    teamId?: string;

    /**
     * (Legal values: UNSELECTED, FILL, TOP, JUNGLE, MIDDLE, BOTTOM, UTILITY)
     * @remarks `Declarations.ClashPosition` (enum centralisé, réutilisable) ; `| string` reste
     * permissif si Riot ajoute une valeur non listée. Le schéma utilise `z.enum()` — `ts-to-zod`
     * ne peut pas valider ce champ (limitation de l'outil sur les types importés d'un autre fichier,
     * voir `ts-to-zod.config.cjs`, entrée `PlayerSchema`, `skipValidation: true`).
     */
    position: Declarations.ClashPosition | string;

    /**
     * 	(Legal values: CAPTAIN, MEMBER)
     * @remarks `Declarations.ClashRole`, voir `position` ci-dessus pour la raison.
     */
    role: Declarations.ClashRole | string;
}

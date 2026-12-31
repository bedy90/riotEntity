import { Declarations } from '../../../index.js';

/**
 * Interface IAccountRegionDTO
 *
 * @namespace Account
 * @version v1
 * @name IAccountRegionDTO
 * @strict
 */
export interface IAccountRegionDTO_v1 {
    /**
     * Player Universal Unique Identifier.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `AccountRegionSchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    /**
     * Game to lookup active region
     */
    gameName: string;

    /**
     * Player active region
     */
    region: string;
}

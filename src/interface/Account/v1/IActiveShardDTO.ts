import { Declarations } from '../../../index.js';

/**
 * Interface IActiveShardDTO
 *
 * @namespace Account
 * @version v1
 * @name IActiveShardDTO
 * @strict
 */
export interface IActiveShardDTO_v1 {
    /**
     * Encrypted PUUID.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `ActiveShardSchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    /**
     * lor or val
     */
    game: string;

    activeShard: string;
}

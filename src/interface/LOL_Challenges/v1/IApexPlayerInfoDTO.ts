import { Declarations } from '../../../index.js';

/**
 * Interface IApexPlayerInfoDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IApexPlayerInfoDTO
 * @prefix LOL_
 * @strict
 */
export interface IApexPlayerInfoDTO_v1 {
    /**
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `ApexPlayerInfoSchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    value: number;

    position: number;
}

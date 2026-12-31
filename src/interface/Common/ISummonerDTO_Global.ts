import { Declarations } from '../../index.js';

/**
 * Interface ISummonerDTO_Global
 *
 * @namespace Global
 * @version v1
 * @name ISummonerDTO_Global
 * @strict
 */
export interface ISummonerDTO_Global {
    /**
     * 	ID of the summoner icon associated with the summoner
     * @format int
     * @minimum 0
     */
    profileIconId: number;

    /**
     * Date summoner was last modified specified as epoch milliseconds.
     * The following events will update this timestamp: profile icon change,
     * playing the tutorial or advanced tutorial, finishing a game, summoner name change
     * @schema bigint().min(BigInt(0)).optional()
     */
    revisionDate?: bigint;

    /**
     * Encrypted PUUID.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `Summoner_GlobalSchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    /**
     * Summoner level associated with the summoner.
     * @schema bigint().min(BigInt(1))
     */
    summonerLevel: bigint;
}

import { Interfaces, Declarations } from '../../../index.js';

/**
 * Interface ILeagueItemDTO
 *
 * @namespace League
 * @version v4
 * @name ILeagueItemDTO
 * @strict
 */
export interface ILeagueItemDTO_v4 {
    freshBlood: boolean;

    /**
     * 	Winning team on Summoners Rift.
     * @format int
     * @minimum 0
     */
    wins: number;

    miniSeries?: Interfaces.IMiniSeriesDTO_v4;

    inactive: boolean;

    veteran: boolean;

    hotStreak: boolean;

    rank: string;

    /**
     * @format int
     * @minimum 0
     */
    leaguePoints: number;

    /**
     * Losing team on Summoners Rift.
     * @format int
     * @minimum 0
     */
    losses: number;

     /**
     * Player's encrypted puuid.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `League_LeagueItemSchema`, `skipValidation: true`).
     */
     puuid: Declarations.Puuid;
}
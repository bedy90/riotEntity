import { IMiniSeriesDTO_Global } from './IMiniSeriesDTO_Global.js';
import { Declarations } from '../../index.js';

/**
 * Interface ILeagueEntryDTO_Global
 *
 * @namespace Global
 * @version v1
 * @name ILeagueEntryDTO_Global
 * @strict
 */
export interface ILeagueEntryDTO_Global {
    leagueId: string;

    /**
     * Player's summonerId (Encrypted)
     * @removed
     */
    summonerId?: string;

     /**
     * Player's encrypted puuid.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois) ; `queueType`
     * ci-dessous référence déjà un type importé, d'où `ts-to-zod.config.cjs`, entrée
     * `LeagueEntry_GlobalSchema`, `skipValidation: true`.
     */
    puuid: Declarations.Puuid;

    /**
     * @remarks `Declarations.QueueType` (enum centralisé, réutilisable) ; `| string` reste permissif
     * car certaines valeurs réelles (ex. `RANKED_TFT_TURBO`, voir `TFT_League.ILeagueEntryDTO_v1`)
     * ne sont pas couvertes par l'enum actuel. Le schéma utilise `z.enum()` — `ts-to-zod` ne
     * peut pas valider ce champ (limitation de l'outil sur les types importés d'un autre fichier,
     * voir `ts-to-zod.config.cjs`, entrée `LeagueEntry_GlobalSchema`, `skipValidation: true`).
     */
    queueType: Declarations.QueueType | string;

    tier: string;

    /**
     * The player's division within a tier.
     */
    rank: string;

    /**
     * @format int
     * @minimum 0
     */
    leaguePoints: number;

    /**
     * Winning team on Summoners Rift. First placement in Teamfight Tactics.
     * @format int
     * @minimum 0
     */
    wins: number;

    /**
     * Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.
     * @format int
     * @minimum 0
     */
    losses: number;

    hotStreak: boolean;

    veteran: boolean;

    freshBlood: boolean;

    inactive: boolean;

    miniSeries?: IMiniSeriesDTO_Global;
}

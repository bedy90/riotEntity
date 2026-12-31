import { Interfaces, Declarations } from '../../../index.js';

/**
 * Interface TFT - ILeagueEntryDTO
 *
 * @namespace TFT_League
 * @version v1
 * @name ILeagueEntryDTO
 * @prefix TFT_
 * @strict
 */
export interface ILeagueEntryDTO_v1 extends Interfaces.Common.ILeagueEntryDTO_Global {
    /**
     * Player Universal Unique Identifier (Encrypted).
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois) ; héritée de
     * `Common.ILeagueEntryDTO_Global`, redéclarée ici pour documentation. `ts-to-zod.config.cjs`,
     * entrée `LeagueEntrySchema`, `skipValidation: true` (déjà requis par `queueType`, hérité).
     */
    puuid: Declarations.Puuid;

    /**
     * Only included for the RANKED_TFT_TURBO queueType. (Legal values: ORANGE, PURPLE, BLUE, GREEN, GRAY)
     */
    ratedTier: string;

    /**
     * Only included for the RANKED_TFT_TURBO queueType.
     * @format int
     * @minimum 0
     */
    ratedRating: number;

    //  /**
    //  * Not included for the RANKED_TFT_TURBO queueType.
    //  */
    // miniSeries: IMiniSeriesDTO;
}

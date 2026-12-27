import { Interfaces } from '../../../index.js';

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
     * @minLength 78
     * @maxLength 78
     */
     puuid: string;
}
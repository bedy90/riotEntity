import { Interfaces, Declarations } from '../../../index.js';

/**
 * Interface IChampionMasteryDTO
 *
 * @namespace ChampionMastery
 * @version v4
 * @name IChampionMasteryDTO
 * @strict
 */
export interface IChampionMasteryDTO_v4 {
    /**
     * Player Universal Unique Identifier.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `ChampionMasterySchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    /**
     * Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.
     */
    championPointsUntilNextLevel: bigint;

    /**
     * Is chest granted for this champion or not in current season.
     */
    chestGranted: boolean;

    /**
     * Champion ID for this entry.
     */
    championId: bigint;

    /**
     * Last time this champion was played by this player - in Unix milliseconds time format.
     */
    lastPlayTime: bigint;

    /**
     * 	Champion level for specified player and champion combination.
     * @format int
     */
    championLevel: number;

    /**
     * Total number of champion points for this player and champion combination - they are used to determine championLevel.
     * @format int
     */
    championPoints: number;

    /**
     * Number of points earned since current level has been achieved.
     */
    championPointsSinceLastLevel: bigint;

    /**
     * @format int
     */
    markRequiredForNextLevel: number;

    /**
     * @format int
     */
    championSeasonMilestone: number;

    nextSeasonMilestone?: Interfaces.INextSeasonMilestonesDTO_v4;

    /**
     * 	The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.
     * @format int
     */
    tokensEarned: number;

    milestoneGrades: string[];
}

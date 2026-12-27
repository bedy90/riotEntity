/**
 * Interface IChampionInfo
 *
 * @namespace Champion
 * @version v3
 * @name IChampionInfo
 * @strict
 */
export interface IChampionInfo_v3 {
    /**
     * The maximum level required to be considered a "newPlayer".
     * @format int
     */
    maxNewPlayerLevel: number;

    /**
     * Champion rotate for "newPlayer"
     * @elementFormat int
     */
    freeChampionIdsForNewPlayers: number[];

    /**
     * Champion rotate. (for all player we are not a "newPlayer")
     * @elementFormat int
     */
    freeChampionIds: number[];
}


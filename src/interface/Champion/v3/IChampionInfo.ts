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
     * @removed
     */
    maxNewPlayerLevel?: number;

    /**
     * Champion rotate for "newPlayer". Nommé `freeChampionIdsForNewPlayers` dans une ancienne
     * version de l'API, renommé `newplayer` depuis (doc officielle Riot, champion-v3).
     * @elementFormat int
     */
    newplayer: number[];

    /**
     * Champion rotate. (for all player we are not a "newPlayer"). Nommé `freeChampionIds` dans
     * une ancienne version de l'API, renommé `sr` depuis (doc officielle Riot, champion-v3).
     * @elementFormat int
     */
    sr: number[];
}


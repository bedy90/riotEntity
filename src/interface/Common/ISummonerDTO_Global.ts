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
     * Encrypted PUUID. Exact length of 78 characters.
     * @minLength 78
     * @maxLength 78
     */
    puuid: string;

    /**
     * Summoner level associated with the summoner.
     * @schema bigint().min(BigInt(1))
     */
    summonerLevel: bigint;
}

/**
 * Interface IActiveShardDTO
 *
 * @namespace Account
 * @version v1
 * @name IActiveShardDTO
 * @strict
 */
export interface IActiveShardDTO_v1 {
    /**
     * Encrypted PUUID. Exact length of 78 characters.
     * @minLength 78
     * @maxLength 78
     */
    puuid: string;

    /**
     * lor or val
     */
    game: string;

    activeShard: string;
}
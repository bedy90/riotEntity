/**
 * Interface IAccountRegionDTO
 *
 * @namespace Account
 * @version v1
 * @name IAccountRegionDTO
 * @strict
 */
export interface IAccountRegionDTO_v1 {
    /**
     * Player Universal Unique Identifier
     * @minLength 78
     * @maxLength 78
     */
    puuid: string;

    /**
     * Game to lookup active region
     */
    gameName: string;

    /**
     * Player active region
     */
    region: string;
}

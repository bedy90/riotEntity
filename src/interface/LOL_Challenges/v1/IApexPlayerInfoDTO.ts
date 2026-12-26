/**
 * Interface IApexPlayerInfoDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IApexPlayerInfoDTO
 * @prefix LOL_
 * @strict
 */
export interface IApexPlayerInfoDTO_v1 {
    /**
     * @minLength 78
     * @maxLength 78
     */
    puuid: string;

    value: number;

    position: number;
}

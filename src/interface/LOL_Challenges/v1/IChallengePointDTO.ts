/**
 * Interface IChallengePointDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IChallengePointDTO
 * @prefix LOL_
 * @strict
 */
export interface IChallengePointDTO_v1 {
    level: string;

    current: number;

    max: number;

    /**
     * @remarks Nom exact renvoyé par l'API Riot : coquille officielle ("precentile", pas
     * "percentile") confirmée par la doc `api-details/lol-challenges-v1`.
     */
    precentile: number;
}

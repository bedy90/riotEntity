/**
 * Interface IChallengeInfoDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IChallengeInfoDTO
 * @prefix LOL_
 * @strict
 */
export interface IChallengeInfoDTO_v1 {
    percentile: number;

    playersInLevel: number;

    achievedTime: number;

    value: number;

    challengeId: number;

    /**
     * (Legal values: NONE, IRON, BRONZE, SILVER, GOLD, PLATINUM, DIAMOND, MASTER, GRANDMASTER,
     * CHALLENGER, HIGHEST_NOT_LEADERBOARD_ONLY, HIGHEST, LOWEST)
     * @remarks Reste en `string` libre plutôt que `Declarations.Level` : cet enum est numérique
     * (0-9) et ne couvre pas HIGHEST_NOT_LEADERBOARD_ONLY/HIGHEST/LOWEST, alors que ce champ est
     * une vraie string Riot. Même traitement que `tier`/`rank` ailleurs dans le projet.
     */
    level: string;

    position: number;
}

/**
 * Interface IPlayerClientPreferencesDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IPlayerClientPreferencesDTO
 * @prefix LOL_
 * @strict
 */
export interface IPlayerClientPreferencesDTO_v1 {
    bannerAccent: string;

    title: string;

    /**
     * @remarks Documenté `List[string]` par Riot. Un échantillon observé montrait des identifiants
     * numériques (ex: 600006) ; on suit ici la doc officielle — à revalider si une réponse réelle
     * la contredit.
     */
    challengeIds: string[];

    crestBorder: string;

    prestigeCrestBorderLevel: number;
}

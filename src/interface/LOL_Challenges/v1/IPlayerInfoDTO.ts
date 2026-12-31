import { Interfaces } from '../../../index.js';

/**
 * Interface IPlayerInfoDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IPlayerInfoDTO
 * @prefix LOL_
 * @strict
 */
export interface IPlayerInfoDTO_v1 {
    challenges: Interfaces.ILOL_ChallengeInfoDTO_v1[];

    preferences: Interfaces.ILOL_PlayerClientPreferencesDTO_v1;

    totalPoints: Interfaces.ILOL_ChallengePointDTO_v1;

    /**
     * @remarks `Record` (et non `Map`) : voir `localizedNames` dans `IChallengeConfigInfoDTO` pour
     * la raison (la réponse de l'API Riot est du JSON désérialisé, jamais une vraie instance `Map`).
     */
    categoryPoints: Record<string, Interfaces.ILOL_ChallengePointDTO_v1>;
}

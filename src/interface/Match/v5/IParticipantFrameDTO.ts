import { Interfaces } from '../../../index.js';

/**
 * Interface IParticipantFrameDTO
 *
 * @namespace Match
 * @version v5
 * @name IParticipantFrameDTO
 * @strict
 */
export interface IParticipantFrameDTO_v5 {
    championStats: Interfaces.IChampionStatsDTO_v5;

    currentGold: number;

    damageStats: Interfaces.IDamageStatsDTO_v5;

    goldPerSecond: number;

    jungleMinionsKilled: number;

    level: number;

    minionsKilled: number;

    participantId: number;

    position: Interfaces.IPositionDTO_v5;

    timeEnemySpentControlled: number;

    totalGold: number;

    xp: number;
}

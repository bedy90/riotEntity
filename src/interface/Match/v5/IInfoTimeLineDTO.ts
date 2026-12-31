import { Interfaces } from '../../../index.js';

/**
 * Interface IInfoTimeLineDTO
 *
 * @namespace Match
 * @version v5
 * @name IInfoTimeLineDTO
 * @strict
 */
export interface IInfoTimeLineDTO_v5 {
    /**
     * Refer to indicate if the game ended in termination.
     */
    endOfGameResult: string;

    frameInterval: bigint;

    gameId: bigint;

    participants: Interfaces.IParticipantTimeLineDTO_v5[];

    frames: Interfaces.IFramesTimeLineDTO_v5[];
}

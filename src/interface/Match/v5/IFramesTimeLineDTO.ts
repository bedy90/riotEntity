import { Interfaces } from '../../../index.js';

/**
 * Interface IFramesTimeLineDTO
 *
 * @namespace Match
 * @version v5
 * @name IFramesTimeLineDTO
 * @strict
 */
export interface IFramesTimeLineDTO_v5 {
    events: Interfaces.IEventsTimeLineDTO_v5[];

    participantFrames: Interfaces.IParticipantFramesDTO_v5;

    timestamp: number;
}

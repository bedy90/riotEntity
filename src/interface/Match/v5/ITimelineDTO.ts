import { Interfaces } from '../../../index.js';

/**
 * Interface ITimelineDTO
 *
 * GET /lol/match/v5/matches/{matchId}/timeline
 *
 * @namespace Match
 * @version v5
 * @name ITimelineDTO
 * @strict
 */
export interface ITimelineDTO_v5 {
    /**
     * Match metadata.
     */
    metadata: Interfaces.IMetadataTimeLineDTO_v5;

    /**
     * Match info.
     */
    info: Interfaces.IInfoTimeLineDTO_v5;
}

/**
 * Interface IMetadataTimeLineDTO
 *
 * @namespace Match
 * @version v5
 * @name IMetadataTimeLineDTO
 * @strict
 */
export interface IMetadataTimeLineDTO_v5 {
    /**
     * Match data version.
     */
    dataVersion: string;

    /**
     * Match id.
     */
    matchId: string;

    /**
     * A list of participant PUUIDs.
     */
    participants: string[];
}

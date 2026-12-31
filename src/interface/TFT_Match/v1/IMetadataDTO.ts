/**
 * Interface TFT - IMetadataDTO
 *
 * @namespace TFT_Match
 * @version v1
 * @name IMetadataDTO
 * @prefix TFT_
 * @strict
 */
export interface IMetadataDTO_v1 {
    /**
     * 	Match data version.
     */
    data_version: string;

    /**
     * Match id.
     */
    match_id: string;

    /**
     * A list of participant PUUIDs.
     */
    participants: string[];
}

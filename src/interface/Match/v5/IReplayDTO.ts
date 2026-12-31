/**
 * Interface IReplayDTO
 *
 * @namespace Match
 * @version v5
 * @name IReplayDTO
 * @strict
 */
export interface IReplayDTO_v5 {
    /**
     * Total of replay files
     */
    total: number;

    /**
     * Replay files URL (.rofl)
     */
    matchFileURLs: string[];
}

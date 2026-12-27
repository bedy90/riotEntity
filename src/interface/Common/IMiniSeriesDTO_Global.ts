/**
 * Interface IMiniSeriesDTO_Global
 *
 * @namespace Global
 * @version v1
 * @name IMiniSeriesDTO_Global
 * @strict
 */
export interface IMiniSeriesDTO_Global {
    /**
     * @format int
     * @minimum 0
     */
    losses: number;

    progress: string;

    /**
     * @format int
     * @minimum 0
     */
    target: number;

    /**
     * @format int
     * @minimum 0
     */
    wins: number;
}

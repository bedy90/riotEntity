// eslint-disable max-len
// eslint-disable no-shadow
import { Interfaces } from '../../../index.js';

/**
 * Interface TFT - IInfoDTO
 *
 * @namespace TFT_Match
 * @version v1
 * @name IInfoDTO
 * @prefix TFT_
 * @strict
 */
export interface IInfoDTO_v1 {
    /**
     * Refer to indicate if the game ended in termination.
     */
    endOfGameResult: string;

    /**
     * Unix timestamp for when the game is created on the game server (i.e., the loading screen).
     */
    gameCreation: bigint;

    gameId: bigint;

    /**
     * 	Unix timestamp.
     */
    game_datetime: bigint;

    /**
     * Game length in seconds.
     */
    game_length: number;

    /**
     * 	Game variation key. Game variations documented in TFT static data.
     * @deprecated
     */
    game_variation: string;

    game_version: string;

    /**
     * Refer to the Game Constants documentation.
     */
    mapId: number;

    participants: Interfaces.ITFT_ParticipantDTO_v1[];

    /**
     * Please refer to the League of Legends documentation.
     */
    queue_id: number;

    /**
     * 	Please refer to the League of Legends documentation.
     * @deprecated Use `queue_id` instead.
     */
    queueId: number;

    /**
     * Teamfight Tactics game type.
     */
    tft_game_type: string;

    /**
     * Teamfight Tactics game set.
     */
    tft_set_core_name: string;

    /**
     * Teamfight Tactics set number.
     */
    tft_set_number: number;
}

import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ParticipantSchema_v1 } from './ParticipantSchema.js';

export const InfoSchema_v1 = z.object({
    endOfGameResult: z.string(),
    gameCreation: z.bigint(),
    gameId: z.bigint(),
    game_datetime: z.bigint(),
    game_length: z.number(),
    game_variation: z.string(),
    game_version: z.string(),
    mapId: z.number().int(),
    participants: z.array(ParticipantSchema_v1),
    queue_id: z.number().int(),
    queueId: z.number().int(),
    tft_game_type: z.string(),
    tft_set_core_name: z.string(),
    tft_set_number: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_InfoDTO_v1>;

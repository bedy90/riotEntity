import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ParticipantSchema_v1 } from './ParticipantSchema.js';

export const InfoSchema_v1 = z.object({
    game_datetime: z.number().int(),
    game_length: z.number(),
    game_variation: z.string(),
    game_version: z.string(),
    participants: z.array(ParticipantSchema_v1),
    queueId: z.number().int(),
    tft_set_number: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_InfoDTO_v1>;

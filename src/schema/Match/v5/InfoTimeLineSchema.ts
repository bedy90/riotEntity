import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ParticipantTimeLineSchema_v5 } from './ParticipantTimeLineSchema.js';
import { FramesTimeLineSchema_v5 } from './FramesTimeLineSchema.js';

export const InfoTimeLineSchema_v5 = z.object({
    endOfGameResult: z.string(),
    frameInterval: z.bigint(),
    gameId: z.bigint(),
    participants: z.array(ParticipantTimeLineSchema_v5),
    frames: z.array(FramesTimeLineSchema_v5),
}).strict() satisfies z.ZodType<Interfaces.IInfoTimeLineDTO_v5>;

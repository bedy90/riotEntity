import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const TournamentPhaseSchema_v1 = z.object({
    id: z.number().int(),
    registrationTime: z.bigint(),
    startTime: z.bigint(),
    cancelled: z.boolean(),
}).strict() satisfies z.ZodType<Interfaces.IClash_TournamentPhaseDTO_v1>;

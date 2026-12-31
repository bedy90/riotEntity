import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ChallengePointSchema_v1 = z.object({
    level: z.string(),
    current: z.number(),
    max: z.number(),
    precentile: z.number(),
}).strict() satisfies z.ZodType<Interfaces.ILOL_ChallengePointDTO_v1>;

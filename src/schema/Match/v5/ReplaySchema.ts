import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ReplaySchema_v5 = z.object({
    total: z.number().int(),
    matchFileURLs: z.array(z.string()),
}).strict() satisfies z.ZodType<Interfaces.IReplayDTO_v5>;

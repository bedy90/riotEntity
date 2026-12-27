import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const MiniSeriesSchema_Global = z.object({
    losses: z.number().int().min(0),
    progress: z.string(),
    target: z.number().int().min(0),
    wins: z.number().int().min(0),
}).strict() satisfies z.ZodType<Interfaces.Common.IMiniSeriesDTO_Global>;

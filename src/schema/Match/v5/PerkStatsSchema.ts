import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const PerkStatsSchema_v5 = z.object({
    defense: z.number().int(),
    flex: z.number().int(),
    offense: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IPerkStatsDTO_v5>;

import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { LeagueItemSchema_v1 } from './LeagueItemSchema.js';

export const LeagueListSchema_v1 = z.object({
    leagueId: z.string(),
    entries: z.array(LeagueItemSchema_v1),
    tier: z.string(),
    name: z.string(),
    queue: z.string(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_LeagueListDTO_v1>;

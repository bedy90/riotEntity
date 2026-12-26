import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const BannedChampionSchema_Global = z.object({
    pickTurn: z.number().int(),
    championId: z.bigint(),
    teamId: z.bigint(),
}).strict() satisfies z.ZodType<Interfaces.Common.IBannedChampion_Global>;
